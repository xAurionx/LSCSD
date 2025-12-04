using LSCSD.Application.DTOs;
using LSCSD.Application.Interfaces;
using LSCSD.Domain.Entities;
using LSCSD.Domain.Interfaces;
using Microsoft.Extensions.Configuration;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Text.Json;
using System.IdentityModel.Tokens.Jwt;
using Microsoft.IdentityModel.Tokens;
using System.Security.Claims;
using System.Text;

namespace LSCSD.Application.Services
{
    public class AuthService : IAuthService
    {
        private readonly IRepository<User> _userRepository;
        private readonly IRepository<Character> _characterRepository;
        private readonly HttpClient _httpClient;
        private readonly IConfiguration _configuration;
        private readonly string _discordClientId;
        private readonly string _discordClientSecret;
        private readonly string _discordGuildId;
        private readonly string _discordRedirectUri;

        public AuthService(
            IRepository<User> userRepository,
            IRepository<Character> characterRepository,
            IHttpClientFactory httpClientFactory, 
            IConfiguration configuration)
        {
            _userRepository = userRepository;
            _characterRepository = characterRepository;
            _httpClient = httpClientFactory.CreateClient();
            _configuration = configuration;
            _discordClientId = configuration["Discord:ClientId"] ?? throw new ArgumentNullException("Discord ClientId not configured");
            _discordClientSecret = configuration["Discord:ClientSecret"] ?? throw new ArgumentNullException("Discord ClientSecret not configured");
            _discordGuildId = configuration["Discord:GuildId"] ?? throw new ArgumentNullException("Discord GuildId not configured");
            _discordRedirectUri = configuration["Discord:RedirectUri"] ?? throw new ArgumentNullException("Discord RedirectUri not configured");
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
                var user = await GetOrCreateUserAsync(discordUser, tokenResponse, guildMember);

                // 5. Generate JWT token (initially without character)
                var jwtToken = GenerateJwtToken(user, null);

                // 7. Get user's characters
                var characters = await _characterRepository.FindAsync(c => c.DiscordId == user.DiscordId);

                // 8. Return login response
                return new LoginResponseDto
                {
                    UserId = user.Id!,
                    DiscordUsername = user.DiscordUsername,
                    DiscordAvatar = GetAvatarUrl(discordUser.Id, discordUser.Avatar),
                    ApplicationRoles = new List<string>(), // User-level roles removed
                    DiscordRoles = user.DiscordRoles,
                    Token = jwtToken,
                    TokenExpiry = DateTime.UtcNow.AddMinutes(int.Parse(_configuration["Jwt:ExpiryInMinutes"] ?? "1440")),
                    Characters = characters.ToList()
                };
            }
            catch (HttpRequestException ex)
            {
                throw new Exception($"Error de conexión con Discord API: {ex.Message}", ex);
            }
            catch (Exception ex)
            {
                throw new Exception($"Error en autenticación con Discord: {ex.Message}", ex);
            }
        }

        private async Task<DiscordTokenResponse> ExchangeCodeForTokenAsync(string code, string redirectUri)
        {
            var tokenUrl = "https://discord.com/api/oauth2/token";
            
            // Usar el redirectUri proporcionado o el configurado por defecto
            var actualRedirectUri = string.IsNullOrEmpty(redirectUri) ? _discordRedirectUri : redirectUri;
            
            Console.WriteLine($"[DEBUG] Intercambiando código de Discord");
            Console.WriteLine($"[DEBUG] Redirect URI: {actualRedirectUri}");
            Console.WriteLine($"[DEBUG] Código (primeros 10 chars): {code?.Substring(0, Math.Min(10, code?.Length ?? 0))}...");
            
            var requestData = new Dictionary<string, string>
            {
                { "client_id", _discordClientId },
                { "client_secret", _discordClientSecret },
                { "grant_type", "authorization_code" },
                { "code", code },
                { "redirect_uri", actualRedirectUri }
            };

            var response = await _httpClient.PostAsync(tokenUrl, new FormUrlEncodedContent(requestData));
            
            if (!response.IsSuccessStatusCode)
            {
                var error = await response.Content.ReadAsStringAsync();
                Console.WriteLine($"[ERROR] Discord token exchange failed:");
                Console.WriteLine($"[ERROR] Status: {response.StatusCode}");
                Console.WriteLine($"[ERROR] Response: {error}");
                throw new HttpRequestException($"Error al intercambiar código: {error}");
            }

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
            
            var request = new HttpRequestMessage(HttpMethod.Get, userUrl);
            request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", accessToken);
            
            var response = await _httpClient.SendAsync(request);
            response.EnsureSuccessStatusCode();

            var json = await response.Content.ReadAsStringAsync();
            var userData = JsonSerializer.Deserialize<JsonElement>(json);

            return new DiscordUserDto
            {
                Id = userData.GetProperty("id").GetString() ?? "",
                Username = userData.GetProperty("username").GetString() ?? "",
                Discriminator = userData.TryGetProperty("discriminator", out var disc) ? disc.GetString() : "0",
                Avatar = userData.TryGetProperty("avatar", out var avatar) ? avatar.GetString() : null,
                Email = userData.TryGetProperty("email", out var email) ? email.GetString() : null,
                Verified = userData.TryGetProperty("verified", out var verified) ? verified.GetBoolean() : null
            };
        }

        private async Task<DiscordGuildMemberDto> GetGuildMemberAsync(string accessToken, string userId)
        {
            var memberUrl = $"https://discord.com/api/users/@me/guilds/{_discordGuildId}/member";
            
            var request = new HttpRequestMessage(HttpMethod.Get, memberUrl);
            request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", accessToken);
            
            var response = await _httpClient.SendAsync(request);
            
            if (!response.IsSuccessStatusCode)
            {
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

        private async Task<User> GetOrCreateUserAsync(
            DiscordUserDto discordUser, 
            DiscordTokenResponse tokenResponse,
            DiscordGuildMemberDto guildMember)
        {
            var existingUsers = await _userRepository.FindAsync(u => u.DiscordId == discordUser.Id);
            var user = existingUsers.FirstOrDefault();
            
            if (user == null)
            {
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
                    IsActive = true,
                    LastLogin = DateTime.UtcNow,
                    CreatedAt = DateTime.UtcNow
                };

                await _userRepository.CreateAsync(user);
            }
            else
            {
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

            return user;
        }

        // MapDiscordRolesToApplicationRoles removed - roles are now on characters

        private string GenerateJwtToken(User user, Character? character)
        {
            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_configuration["Jwt:Key"] ?? throw new Exception("JWT Key not configured")));
            var credentials = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var claims = new List<Claim>
            {
                new Claim(ClaimTypes.NameIdentifier, user.Id!),
                new Claim(ClaimTypes.Name, user.DiscordUsername),
                new Claim("DiscordId", user.DiscordId)
            };

            // Add character-specific claims if character is selected
            if (character != null)
            {
                claims.Add(new Claim("CharacterId", character.Id!));
                claims.Add(new Claim("CharacterName", $"{character.CharacterName} {character.CharacterLastName}"));
                claims.Add(new Claim("Rank", character.Rank ?? "Ciudadano"));
                
                if (!string.IsNullOrEmpty(character.BadgeNumber))
                {
                    claims.Add(new Claim("BadgeNumber", character.BadgeNumber));
                }
                
                if (!string.IsNullOrEmpty(character.Department))
                {
                    claims.Add(new Claim("Department", character.Department));
                }

                // Add character roles
                foreach (var role in character.ApplicationRoles)
                {
                    claims.Add(new Claim(ClaimTypes.Role, role));
                }
            }
            else
            {
                // No character selected, only basic citizen role
                claims.Add(new Claim(ClaimTypes.Role, "Citizen"));
            }

            var token = new JwtSecurityToken(
                issuer: _configuration["Jwt:Issuer"],
                audience: _configuration["Jwt:Audience"],
                claims: claims,
                expires: DateTime.UtcNow.AddMinutes(int.Parse(_configuration["Jwt:ExpiryInMinutes"] ?? "1440")),
                signingCredentials: credentials
            );

            return new JwtSecurityTokenHandler().WriteToken(token);
        }

        private string GetAvatarUrl(string userId, string? avatarHash)
        {
            if (string.IsNullOrEmpty(avatarHash))
            {
                return $"https://cdn.discordapp.com/embed/avatars/{int.Parse(userId) % 5}.png";
            }

            return $"https://cdn.discordapp.com/avatars/{userId}/{avatarHash}.png";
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
                    ApplicationRoles = new List<string>(),
                    DiscordRoles = user.DiscordRoles,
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
            // This method is no longer valid - roles are now on characters
            // Keep for backwards compatibility but return false
            return false;
        }

        public async Task<bool> UpdateUserProfileAsync(string userId, UpdateUserProfileDto dto)
        {
            // This method is no longer valid - profile info is now on characters
            // Keep for backwards compatibility but return false
            return false;
        }

        public async Task<bool> ValidateUserRoleAsync(string userId, string requiredRole)
        {
            // Roles are now on characters, not users
            // This needs character context to validate properly
            return false;
        }

        public async Task<List<string>> GetUserPermissionsAsync(string userId)
        {
            // Permissions are now on characters, not users
            // This needs character context to get permissions properly
            return new List<string> { "Citizen" };
        }

        public async Task<LoginResponseDto> SelectCharacterAsync(string userId, string characterId)
        {
            var user = await _userRepository.GetByIdAsync(userId);
            if (user == null)
                throw new Exception("Usuario no encontrado");

            var character = await _characterRepository.GetByIdAsync(characterId);
            if (character == null)
                throw new Exception("Personaje no encontrado");

            // DEBUG: Log raw character data
            Console.WriteLine($"[DEBUG] Character loaded from MongoDB:");
            Console.WriteLine($"[DEBUG] - Name: {character.CharacterName} {character.CharacterLastName}");
            Console.WriteLine($"[DEBUG] - ApplicationRoles type: {character.ApplicationRoles.GetType().FullName}");
            Console.WriteLine($"[DEBUG] - ApplicationRoles count: {character.ApplicationRoles.Count}");
            Console.WriteLine($"[DEBUG] - ApplicationRoles content:");
            for (int i = 0; i < character.ApplicationRoles.Count; i++)
            {
                Console.WriteLine($"[DEBUG]   [{i}] = '{character.ApplicationRoles[i]}' (type: {character.ApplicationRoles[i].GetType().FullName})");
            }

            // Verify the character belongs to this user
            if (character.DiscordId != user.DiscordId)
                throw new UnauthorizedAccessException("Este personaje no pertenece al usuario");

            // Update user's selected character
            user.SelectedCharacterId = characterId;
            await _userRepository.UpdateAsync(userId, user);

            // Generate new JWT with character info
            var jwtToken = GenerateJwtToken(user, character);

            // Get all user's characters
            var characters = await _characterRepository.FindAsync(c => c.DiscordId == user.DiscordId);

            return new LoginResponseDto
            {
                UserId = user.Id!,
                DiscordUsername = user.DiscordUsername,
                DiscordAvatar = user.DiscordAvatar,
                ApplicationRoles = character.ApplicationRoles,
                DiscordRoles = user.DiscordRoles,
                BadgeNumber = character.BadgeNumber,
                Rank = character.Rank,
                Department = character.Department,
                Token = jwtToken,
                TokenExpiry = DateTime.UtcNow.AddMinutes(int.Parse(_configuration["Jwt:ExpiryInMinutes"] ?? "1440")),
                Characters = characters.ToList()
            };
        }
    }
}
