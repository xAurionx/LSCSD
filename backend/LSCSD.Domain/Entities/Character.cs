using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;
using LSCSD.Domain.Serializers;

namespace LSCSD.Domain.Entities
{
    [BsonIgnoreExtraElements]
    public class Character : BaseEntity
    {
        [BsonElement("characterName")]
        public string CharacterName { get; set; } = string.Empty;

        [BsonElement("characterLastName")]
        public string CharacterLastName { get; set; } = string.Empty;

        [BsonElement("dateOfBirth")]
        public DateTime DateOfBirth { get; set; }

        [BsonElement("gender")]
        public string Gender { get; set; } = string.Empty;

        [BsonElement("phoneNumber")]
        public string PhoneNumber { get; set; } = string.Empty;

        [BsonElement("address")]
        public string Address { get; set; } = string.Empty;

        [BsonElement("occupation")]
        public string? Occupation { get; set; }

        [BsonElement("backstory")]
        public string? Backstory { get; set; }

        [BsonElement("playerName")]
        public string PlayerName { get; set; } = string.Empty;

        [BsonElement("discordId")]
        public string? DiscordId { get; set; }

        [BsonElement("status")]
        public string Status { get; set; } = "Activo";

        [BsonElement("licenses")]
        public List<string> Licenses { get; set; } = new List<string>();

        // LSCSD Application Roles for this character
        [BsonElement("applicationRoles")]
        [BsonSerializer(typeof(StringListSerializer))]
        public List<string> ApplicationRoles { get; set; } = new List<string> { "Citizen" };

        // Profile Information for officers
        [BsonElement("badgeNumber")]
        public string? BadgeNumber { get; set; }

        [BsonElement("rank")]
        public string? Rank { get; set; }

        [BsonElement("department")]
        public string? Department { get; set; }

        // Helper method to check if character has specific role
        public bool HasRole(string role)
        {
            return ApplicationRoles.Contains(role);
        }

        // Helper method to check if character is officer
        public bool IsOfficer()
        {
            return ApplicationRoles.Any(r => r == "Officer" || r == "Sergeant" || r == "Lieutenant" || r == "Captain" || r == "Admin");
        }
    }
}
