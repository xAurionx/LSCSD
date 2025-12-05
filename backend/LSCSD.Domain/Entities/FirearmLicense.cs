using MongoDB.Bson.Serialization.Attributes;

namespace LSCSD.Domain.Entities
{
    public class FirearmLicense : BaseEntity
    {
        // Información del Usuario
        [BsonElement("userId")]
        public string UserId { get; set; } = string.Empty;

        [BsonElement("username")]
        public string Username { get; set; } = string.Empty;

        [BsonElement("discordId")]
        public string DiscordId { get; set; } = string.Empty;

        [BsonElement("characterId")]
        public string CharacterId { get; set; } = string.Empty;

        [BsonElement("characterName")]
        public string CharacterName { get; set; } = string.Empty;

        [BsonElement("licenseType")]
        public string LicenseType { get; set; } = string.Empty; // PF, CCW, GC, LEO CCW, HL

        // Campos IC (In Character)
        [BsonElement("reason")]
        public string Reason { get; set; } = string.Empty;

        [BsonElement("currentOccupation")]
        public string CurrentOccupation { get; set; } = string.Empty;

        [BsonElement("personalReferences")]
        public List<PersonalReference> PersonalReferences { get; set; } = new();

        [BsonElement("passportPhotoUrl")]
        public string PassportPhotoUrl { get; set; } = string.Empty;

        [BsonElement("paymentProofUrl")]
        public string PaymentProofUrl { get; set; } = string.Empty;

        // Campos OOC (Out of Character)
        [BsonElement("statsScreenshotUrl")]
        public string StatsScreenshotUrl { get; set; } = string.Empty;

        [BsonElement("sanctionsScreenshotUrl")]
        public string SanctionsScreenshotUrl { get; set; } = string.Empty;

        [BsonElement("hasIllegalFactionLinks")]
        public string HasIllegalFactionLinks { get; set; } = string.Empty; // "yes" or "no"

        // Estado de la Aplicación
        [BsonElement("status")]
        public string Status { get; set; } = "pending"; // pending, pending-user, rejected, banned, approved, processed

        [BsonElement("applicationNumber")]
        public string ApplicationNumber { get; set; } = string.Empty;

        [BsonElement("submissionDate")]
        public DateTime SubmissionDate { get; set; } = DateTime.UtcNow;

        [BsonElement("reviewedBy")]
        public string? ReviewedBy { get; set; }

        [BsonElement("reviewDate")]
        public DateTime? ReviewDate { get; set; }

        [BsonElement("licenseNumber")]
        public string? LicenseNumber { get; set; }

        [BsonElement("expirationDate")]
        public DateTime? ExpirationDate { get; set; }

        [BsonElement("rejectionReason")]
        public string? RejectionReason { get; set; }

        // Mensajes/Comunicaciones (JSON string)
        [BsonElement("communications")]
        public string Communications { get; set; } = "[]";
    }

    // Clase para referencias personales
    public class PersonalReference
    {
        [BsonElement("name")]
        public string Name { get; set; } = string.Empty;

        [BsonElement("phone")]
        public string Phone { get; set; } = string.Empty;
    }
}
