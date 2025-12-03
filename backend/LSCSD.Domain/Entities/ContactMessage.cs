using MongoDB.Bson.Serialization.Attributes;

namespace LSCSD.Domain.Entities
{
    public class ContactMessage : BaseEntity
    {
        [BsonElement("name")]
        public string Name { get; set; } = string.Empty;

        [BsonElement("email")]
        public string Email { get; set; } = string.Empty;

        [BsonElement("phone")]
        public string? Phone { get; set; }

        [BsonElement("subject")]
        public string Subject { get; set; } = string.Empty;

        [BsonElement("message")]
        public string Message { get; set; } = string.Empty;

        [BsonElement("messageType")]
        public string MessageType { get; set; } = "General";

        [BsonElement("status")]
        public string Status { get; set; } = "Nuevo";

        [BsonElement("respondedBy")]
        public string? RespondedBy { get; set; }

        [BsonElement("responseDate")]
        public DateTime? ResponseDate { get; set; }

        [BsonElement("response")]
        public string? Response { get; set; }
    }
}
