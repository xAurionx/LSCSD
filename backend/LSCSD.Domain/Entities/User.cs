using MongoDB.Bson.Serialization.Attributes;

namespace LSCSD.Domain.Entities
{
    public class User : BaseEntity
    {
        // Discord Authentication
        [BsonElement("discordId")]
        public string DiscordId { get; set; } = string.Empty;

        [BsonElement("discordUsername")]
        public string DiscordUsername { get; set; } = string.Empty;

        [BsonElement("discordDiscriminator")]
        public string? DiscordDiscriminator { get; set; }

        [BsonElement("discordAvatar")]
        public string? DiscordAvatar { get; set; }

        [BsonElement("discordEmail")]
        public string? DiscordEmail { get; set; }

        [BsonElement("accessToken")]
        public string AccessToken { get; set; } = string.Empty;

        [BsonElement("refreshToken")]
        public string? RefreshToken { get; set; }

        [BsonElement("tokenExpiry")]
        public DateTime? TokenExpiry { get; set; }

        // Discord Roles (from server)
        [BsonElement("discordRoles")]
        public List<string> DiscordRoles { get; set; } = new List<string>();

        // LSCSD Application Roles
        [BsonElement("applicationRoles")]
        public List<string> ApplicationRoles { get; set; } = new List<string> { "Citizen" };

        // Profile Information
        [BsonElement("badgeNumber")]
        public string? BadgeNumber { get; set; }

        [BsonElement("rank")]
        public string? Rank { get; set; }

        [BsonElement("department")]
        public string? Department { get; set; }

        [BsonElement("isActive")]
        public bool IsActive { get; set; } = true;

        [BsonElement("lastLogin")]
        public DateTime? LastLogin { get; set; }

        // Helper method to check if user has specific role
        public bool HasRole(string role)
        {
            return ApplicationRoles.Contains(role) || DiscordRoles.Contains(role);
        }

        // Helper method to check if user is officer
        public bool IsOfficer()
        {
            return ApplicationRoles.Any(r => r == "Officer" || r == "Sergeant" || r == "Lieutenant" || r == "Captain" || r == "Admin");
        }
    }
}
