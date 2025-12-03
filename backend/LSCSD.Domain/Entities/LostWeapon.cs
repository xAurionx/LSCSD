using MongoDB.Bson.Serialization.Attributes;

namespace LSCSD.Domain.Entities
{
    public class LostWeapon : BaseEntity
    {
        [BsonElement("ownerName")]
        public string OwnerName { get; set; } = string.Empty;

        [BsonElement("discordId")]
        public string DiscordId { get; set; } = string.Empty;

        [BsonElement("ownerPhone")]
        public string OwnerPhone { get; set; } = string.Empty;

        [BsonElement("ownerEmail")]
        public string OwnerEmail { get; set; } = string.Empty;

        [BsonElement("licenseNumber")]
        public string LicenseNumber { get; set; } = string.Empty;

        [BsonElement("weaponType")]
        public string WeaponType { get; set; } = string.Empty;

        [BsonElement("weaponMake")]
        public string WeaponMake { get; set; } = string.Empty;

        [BsonElement("weaponModel")]
        public string WeaponModel { get; set; } = string.Empty;

        [BsonElement("serialNumber")]
        public string SerialNumber { get; set; } = string.Empty;

        [BsonElement("caliber")]
        public string Caliber { get; set; } = string.Empty;

        [BsonElement("lossDate")]
        public DateTime LossDate { get; set; }

        [BsonElement("lossLocation")]
        public string LossLocation { get; set; } = string.Empty;

        [BsonElement("circumstances")]
        public string Circumstances { get; set; } = string.Empty;

        [BsonElement("policeReportNumber")]
        public string? PoliceReportNumber { get; set; }

        [BsonElement("status")]
        public string Status { get; set; } = "Reportada";

        [BsonElement("caseNumber")]
        public string CaseNumber { get; set; } = string.Empty;

        [BsonElement("reviewedBy")]
        public string? ReviewedBy { get; set; }

        [BsonElement("reviewDate")]
        public DateTime? ReviewDate { get; set; }

        // Mensajes/Comunicaciones (JSON string)
        [BsonElement("communications")]
        public string Communications { get; set; } = "[]";
    }
}
