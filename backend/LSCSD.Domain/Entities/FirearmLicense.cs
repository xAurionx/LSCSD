using MongoDB.Bson.Serialization.Attributes;

namespace LSCSD.Domain.Entities
{
    public class FirearmLicense : BaseEntity
    {
        // Información Personal
        [BsonElement("fullName")]
        public string FullName { get; set; } = string.Empty;

        [BsonElement("discordId")]
        public string DiscordId { get; set; } = string.Empty;

        [BsonElement("dateOfBirth")]
        public DateTime DateOfBirth { get; set; }

        [BsonElement("phoneNumber")]
        public string PhoneNumber { get; set; } = string.Empty;

        [BsonElement("email")]
        public string Email { get; set; } = string.Empty;

        [BsonElement("address")]
        public string Address { get; set; } = string.Empty;

        [BsonElement("nationality")]
        public string Nationality { get; set; } = string.Empty;

        // Identificación
        [BsonElement("idNumber")]
        public string IdNumber { get; set; } = string.Empty;

        [BsonElement("idExpiration")]
        public DateTime IdExpiration { get; set; }

        [BsonElement("badgeNumber")]
        public string? BadgeNumber { get; set; }

        // Tipo de Licencia
        [BsonElement("licenseType")]
        public string LicenseType { get; set; } = string.Empty; // PF, CCW, GC, LEO CCW, HL

        // Verificación de Antecedentes
        [BsonElement("criminalRecord")]
        public string CriminalRecord { get; set; } = "No";

        [BsonElement("mentalHealth")]
        public string MentalHealth { get; set; } = "Estable";

        [BsonElement("substanceAbuse")]
        public string SubstanceAbuse { get; set; } = "No";

        [BsonElement("domesticViolence")]
        public string DomesticViolence { get; set; } = "No";

        // Razón y Entrenamiento
        [BsonElement("reason")]
        public string Reason { get; set; } = string.Empty;

        [BsonElement("training")]
        public string Training { get; set; } = string.Empty;

        // Armas (JSON string)
        [BsonElement("firearms")]
        public string Firearms { get; set; } = "[]";

        // Referencias (JSON string)
        [BsonElement("references")]
        public string References { get; set; } = "[]";

        // Información LEO (opcional)
        [BsonElement("department")]
        public string? Department { get; set; }

        [BsonElement("rank")]
        public string? Rank { get; set; }

        [BsonElement("yearsOfService")]
        public string? YearsOfService { get; set; }

        [BsonElement("supervisor")]
        public string? Supervisor { get; set; }

        // Estado de la Aplicación
        [BsonElement("status")]
        public string Status { get; set; } = "pending"; // pending, pending-user, rejected, banned, approved, processed

        [BsonElement("applicationNumber")]
        public string ApplicationNumber { get; set; } = string.Empty;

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
}
