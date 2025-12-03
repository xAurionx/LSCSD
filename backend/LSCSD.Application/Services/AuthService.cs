using LSCSD.Application.DTOs;
using LSCSD.Application.Interfaces;
using LSCSD.Domain.Entities;
using LSCSD.Domain.Interfaces;
using Microsoft.Extensions.Configuration;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Text.Json;

namespace LSCSD.Application.Services
{
    public class AuthService : IAuthService
    {
        private readonly IRepository<User> _userRepository;
        private readonly HttpClient _httpClient;
        private readonly string _discordClientId;
        private readonly string _discordClientSecret;
        private readonly string _discordGuildId;

        public AuthService(IRepository<User> userRepository, IHttpClientFactory httpClientFactory, IConfiguration configuration)
        {
            _userRepository = userRepository;
            _httpClient = httpClientFactory.CreateClient();
            _discordClientId = configuration["Discord:ClientId"] ?? throw new ArgumentNullException("Discord ClientId not configured");
            _discordClientSecret = configuration["Discord:ClientSecret"] ?? throw new ArgumentNullException("Discord ClientSecret not configured");
            _discordGuildId = configuration["Discord:GuildId"] ?? throw new ArgumentNullException("Discord GuildId not configured");
        }

        public async Task<LoginResponseDto> AuthenticateWithDiscordAsync(DiscordAuthDto authDto)
        {
            try
            {
                // 1. Exchange code for access token
                var tokenResponse = await ExchangeCodeForTokenAsync(authDto.Code, authDto.RedirectUri);

                // 2. Get Discord user info
                var discordUser = await GetDiscordUserAsync(tokenResponse.AccessToken);

                // 3. Get user's roles from Discord server
                var guildMember = await GetGuildMemberAsync(tokenResponse.AccessToken, discordUser.Id);

                // 4. Find or create user in database
                var user = await GetUserByDiscordIdAsync(discordUser.Id);
                
                if (user == null)
                {
                    // Create new user
                    user = new User
                    {
                        DiscordId = discordUser.Id,
                        DiscordUsername = discordUser.Username,
                        DiscordDiscriminator = discordUser.Discriminator,
                        DiscordAvatar = discordUser.Avatar,
                        DiscordEmail = discordUser.Email,
                        AccessToken = tokenResponse.AccessToken,
                        RefreshToken = tokenResponse.RefreshToken,
                        TokenExpiry = DateTime.UtcNow.AddSeconds(tokenResponse.ExpiresIn),
                        DiscordRoles = guildMember.Roles,
                        ApplicationRoles = new List<string> { "Citizen" },
                        IsActive = true,
                        LastLogin = DateTime.UtcNow
                    };

                    await _userRepository.CreateAsync(user);
                }
                else
                {
                    // Update existing user
                    user.DiscordUsername = discordUser.Username;
                    user.DiscordDiscriminator = discordUser.Discriminator;
                    user.DiscordAvatar = discordUser.Avatar;
                    user.DiscordEmail = discordUser.Email;
                    user.AccessToken = tokenResponse.AccessToken;
                    user.RefreshToken = tokenResponse.RefreshToken;
                    user.TokenExpiry = DateTime.UtcNow.AddSeconds(tokenResponse.ExpiresIn);
                    user.DiscordRoles = guildMember.Roles;
                    user.LastLogin = DateTime.UtcNow;

                    await _userRepository.UpdateAsync(user.Id!, user);
                }

                // 5. Map roles to application permissions
                await MapDiscordRolesToApplicationRolesAsync(user);

                // 6. Return login response
                return new LoginResponseDto
                {
                    UserId = user.Id!,
                    DiscordUsername = user.DiscordUsername,
                    DiscordAvatar = user.DiscordAvatar,
                    ApplicationRoles = user.ApplicationRoles,
                    DiscordRoles = user.DiscordRoles,
                    BadgeNumber = user.BadgeNumber,
                    Rank = user.Rank,
                    Department = user.Department,
                    Token = tokenResponse.AccessToken,
                    TokenExpiry = user.TokenExpiry ?? DateTime.UtcNow.AddSeconds(tokenResponse.ExpiresIn)
                };
            }
            catch (Exception ex)
            {
                throw new Exception($"Discord authentication failed: {ex.Message}", ex);
            }
        }

        private async Task<DiscordTokenResponse> ExchangeCodeForTokenAsync(string code, string redirectUri)
        {
            var tokenUrl = "https://discord.com/api/oauth2/token";
            
            var requestData = new Dictionary<string, string>
            {
                { "client_id", _discordClientId },
                { "client_secret", _discordClientSecret },
                { "grant_type", "authorization_code" },
                { "code", code },
                { "redirect_uri", redirectUri }
            };

            var response = await _httpClient.PostAsync(tokenUrl, new FormUrlEncodedContent(requestData));
            response.EnsureSuccessStatusCode();

            var json = await response.Content.ReadAsStringAsync();
            var tokenData = JsonSerializer.Deserialize<JsonElement>(json);

            return new DiscordTokenResponse
            {
                AccessToken = tokenData.GetProperty("access_token").GetString() ?? "",
                TokenType = tokenData.GetProperty("token_type").GetString() ?? "",
                ExpiresIn = tokenData.GetProperty("expires_in").GetInt32(),
                RefreshToken = tokenData.GetProperty("refresh_token").GetString() ?? "",
                Scope = tokenData.GetProperty("scope").GetString() ?? ""
            };
        }

        private async Task<DiscordUserDto> GetDiscordUserAsync(string accessToken)
        {
            var userUrl = "https://discord.com/api/users/@me";
            
            _httpClient.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", accessToken);
            var response = await _httpClient.GetAsync(userUrl);
            response.EnsureSuccessStatusCode();

            var json = await response.Content.ReadAsStringAsync();
            var userData = JsonSerializer.Deserialize<JsonElement>(json);

            return new DiscordUserDto
            {
                Id = userData.GetProperty("id").GetString() ?? "",
                Username = userData.GetProperty("username").GetString() ?? "",
                Discriminator = userData.TryGetProperty("discriminator", out var disc) ? disc.GetString() : null,
                Avatar = userData.TryGetProperty("avatar", out var avatar) ? avatar.GetString() : null,
                Email = userData.TryGetProperty("email", out var email) ? email.GetString() : null,
                Verified = userData.TryGetProperty("verified", out var verified) ? verified.GetBoolean() : null
            };
        }

        private async Task<DiscordGuildMemberDto> GetGuildMemberAsync(string accessToken, string userId)
        {
            var memberUrl = $"https://discord.com/api/users/@me/guilds/{_discordGuildId}/member";
            
            _httpClient.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", accessToken);
            var response = await _httpClient.GetAsync(memberUrl);
            
            if (!response.IsSuccessStatusCode)
            {
                // User is not in the guild, return empty roles
                return new DiscordGuildMemberDto { Roles = new List<string>() };
            }

            var json = await response.Content.ReadAsStringAsync();
            var memberData = JsonSerializer.Deserialize<JsonElement>(json);

            var roles = new List<string>();
            if (memberData.TryGetProperty("roles", out var rolesArray))
            {
                foreach (var role in rolesArray.EnumerateArray())
                {
                    roles.Add(role.GetString() ?? "");
                }
            }

            return new DiscordGuildMemberDto
            {
                Roles = roles,
                Nick = memberData.TryGetProperty("nick", out var nick) ? nick.GetString() : null
            };
        }

        private async Task MapDiscordRolesToApplicationRolesAsync(User user)
        {
            // TODO: Configure role mapping in appsettings.json
            // Example mapping:
            // Discord Role ID -> Application Role
            // "123456789" -> "Officer"
            // "987654321" -> "Admin"
            
            var appRoles = new List<string> { "Citizen" };

            // This is a placeholder - you should configure actual Discord role IDs
            if (user.DiscordRoles.Contains("OFFICER_ROLE_ID"))
                appRoles.Add("Officer");
            
            if (user.DiscordRoles.Contains("ADMIN_ROLE_ID"))
                appRoles.Add("Admin");

            user.ApplicationRoles = appRoles;
            await _userRepository.UpdateAsync(user.Id!, user);
        }

        public async Task<LoginResponseDto?> RefreshTokenAsync(string userId)
        {
            var user = await _userRepository.GetByIdAsync(userId);
            if (user == null || string.IsNullOrEmpty(user.RefreshToken))
                return null;

            try
            {
                var tokenUrl = "https://discord.com/api/oauth2/token";
                
                var requestData = new Dictionary<string, string>
                {
                    { "client_id", _discordClientId },
                    { "client_secret", _discordClientSecret },
                    { "grant_type", "refresh_token" },
                    { "refresh_token", user.RefreshToken }
                };

                var response = await _httpClient.PostAsync(tokenUrl, new FormUrlEncodedContent(requestData));
                response.EnsureSuccessStatusCode();

                var json = await response.Content.ReadAsStringAsync();
                var tokenData = JsonSerializer.Deserialize<JsonElement>(json);

                user.AccessToken = tokenData.GetProperty("access_token").GetString() ?? "";
                user.RefreshToken = tokenData.GetProperty("refresh_token").GetString() ?? "";
                user.TokenExpiry = DateTime.UtcNow.AddSeconds(tokenData.GetProperty("expires_in").GetInt32());

                await _userRepository.UpdateAsync(user.Id!, user);

                return new LoginResponseDto
                {
                    UserId = user.Id!,
                    DiscordUsername = user.DiscordUsername,
                    DiscordAvatar = user.DiscordAvatar,
                    ApplicationRoles = user.ApplicationRoles,
                    DiscordRoles = user.DiscordRoles,
                    BadgeNumber = user.BadgeNumber,
                    Rank = user.Rank,
                    Department = user.Department,
                    Token = user.AccessToken,
                    TokenExpiry = user.TokenExpiry ?? DateTime.UtcNow
                };
            }
            catch
            {
                return null;
            }
        }

        public async Task<bool> RevokeTokenAsync(string userId)
        {
            var user = await _userRepository.GetByIdAsync(userId);
            if (user == null)
                return false;

            user.AccessToken = string.Empty;
            user.RefreshToken = null;
            user.TokenExpiry = null;

            return await _userRepository.UpdateAsync(user.Id!, user);
        }

        public async Task<User?> GetUserByDiscordIdAsync(string discordId)
        {
            var users = await _userRepository.FindAsync(u => u.DiscordId == discordId);
            return users.FirstOrDefault();
        }

        public async Task<User?> GetUserByIdAsync(string userId)
        {
            return await _userRepository.GetByIdAsync(userId);
        }

        public async Task<List<User>> GetAllUsersAsync()
        {
            var users = await _userRepository.GetAllAsync();
            return users.ToList();
        }

        public async Task<bool> UpdateUserRolesAsync(string userId, UpdateUserRolesDto dto)
        {
            var user = await _userRepository.GetByIdAsync(userId);
            if (user == null)
                return false;

            user.ApplicationRoles = dto.ApplicationRoles;
            return await _userRepository.UpdateAsync(userId, user);
        }

        public async Task<bool> UpdateUserProfileAsync(string userId, UpdateUserProfileDto dto)
        {
            var user = await _userRepository.GetByIdAsync(userId);
            if (user == null)
                return false;

            user.BadgeNumber = dto.BadgeNumber;
            user.Rank = dto.Rank;
            user.Department = dto.Department;

            return await _userRepository.UpdateAsync(userId, user);
        }

        public async Task<bool> ValidateUserRoleAsync(string userId, string requiredRole)
        {
            var user = await _userRepository.GetByIdAsync(userId);
            if (user == null || !user.IsActive)
                return false;

            return user.HasRole(requiredRole);
        }

        public async Task<List<string>> GetUserPermissionsAsync(string userId)
        {
            var user = await _userRepository.GetByIdAsync(userId);
            if (user == null || !user.IsActive)
                return new List<string>();

            return user.ApplicationRoles;
        }
    }
}
