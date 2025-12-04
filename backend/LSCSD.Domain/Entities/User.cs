using MongoDB.Bson.Serialization.Attributes;

namespace LSCSD.Domain.Entities
{
    [BsonIgnoreExtraElements]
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

        // Characters owned by this user
        [BsonElement("characters")]
        public List<string>? Characters { get; set; }

        // Currently selected character ID
        [BsonElement("selectedCharacterId")]
        public string? SelectedCharacterId { get; set; }

        [BsonElement("isActive")]
        public bool IsActive { get; set; } = true;

        [BsonElement("lastLogin")]
        public DateTime? LastLogin { get; set; }
    }
}
