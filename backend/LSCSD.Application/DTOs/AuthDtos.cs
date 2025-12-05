using LSCSD.Domain.Entities;

namespace LSCSD.Application.DTOs
{
    // Discord OAuth Response
    public class DiscordAuthDto
    {
        public string Code { get; set; } = string.Empty;
        public string RedirectUri { get; set; } = string.Empty;
    }

    // Discord Token Response
    public class DiscordTokenResponse
    {
        public string AccessToken { get; set; } = string.Empty;
        public string TokenType { get; set; } = string.Empty;
        public int ExpiresIn { get; set; }
        public string RefreshToken { get; set; } = string.Empty;
        public string Scope { get; set; } = string.Empty;
    }

    // Discord User Info
    public class DiscordUserDto
    {
        public string Id { get; set; } = string.Empty;
        public string Username { get; set; } = string.Empty;
        public string? Discriminator { get; set; }
        public string? Avatar { get; set; }
        public string? Email { get; set; }
        public bool? Verified { get; set; }
    }

    // Discord Guild Member (for roles)
    public class DiscordGuildMemberDto
    {
        public DiscordUserDto User { get; set; } = new DiscordUserDto();
        public List<string> Roles { get; set; } = new List<string>();
        public string? Nick { get; set; }
    }

    // Discord Bot Message DTOs
    public class SendDiscordMessageDto
    {
        public string DiscordId { get; set; } = string.Empty;
        public string Message { get; set; } = string.Empty;
    }

    public class SendDiscordEmbedDto
    {
        public string DiscordId { get; set; } = string.Empty;
        public string? Title { get; set; }
        public string? Description { get; set; }
        public string? Color { get; set; } = "5865F2"; // Discord Blurple
    }

    public class ReceiveDiscordMessageDto
    {
        public string DiscordId { get; set; } = string.Empty;
        public string DiscordUsername { get; set; } = string.Empty;
        public string Message { get; set; } = string.Empty;
        public string Timestamp { get; set; } = string.Empty;
        public string? MessageId { get; set; }
        public string? ChannelId { get; set; }
    }

    // Login Response
    public class LoginResponseDto
    {
        public string UserId { get; set; } = string.Empty;
        public string DiscordUsername { get; set; } = string.Empty;
        public string? DiscordAvatar { get; set; }
        public List<string> ApplicationRoles { get; set; } = new List<string>();
        public List<string> DiscordRoles { get; set; } = new List<string>();
        public string? BadgeNumber { get; set; }
        public string? Rank { get; set; }
        public string? Department { get; set; }
        public string Token { get; set; } = string.Empty;
        public DateTime TokenExpiry { get; set; }
        public List<Character> Characters { get; set; } = new List<Character>();
    }

    // Update User Roles DTO
    public class UpdateUserRolesDto
    {
        public List<string> ApplicationRoles { get; set; } = new List<string>();
    }

    // Update User Profile DTO
    public class UpdateUserProfileDto
    {
        public string? BadgeNumber { get; set; }
        public string? Rank { get; set; }
        public string? Department { get; set; }
    }
}
