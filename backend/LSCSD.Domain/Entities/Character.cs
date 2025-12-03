using MongoDB.Bson.Serialization.Attributes;

namespace LSCSD.Domain.Entities
{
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
    }
}
