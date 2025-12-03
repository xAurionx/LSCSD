namespace LSCSD.Application.DTOs
{
    public class CreateFirearmLicenseDto
    {
        // Información Personal
        public string FullName { get; set; } = string.Empty;
        public string DiscordId { get; set; } = string.Empty;
        public DateTime DateOfBirth { get; set; }
        public string PhoneNumber { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Address { get; set; } = string.Empty;
        public string Nationality { get; set; } = string.Empty;

        // Identificación
        public string IdNumber { get; set; } = string.Empty;
        public DateTime IdExpiration { get; set; }
        public string? BadgeNumber { get; set; }

        // Tipo de Licencia
        public string LicenseType { get; set; } = string.Empty;

        // Verificación de Antecedentes
        public string CriminalRecord { get; set; } = "No";
        public string MentalHealth { get; set; } = "Estable";
        public string SubstanceAbuse { get; set; } = "No";
        public string DomesticViolence { get; set; } = "No";

        // Razón y Entrenamiento
        public string Reason { get; set; } = string.Empty;
        public string Training { get; set; } = string.Empty;

        // Armas (JSON string o array)
        public string Firearms { get; set; } = "[]";

        // Referencias (JSON string o array)
        public string References { get; set; } = "[]";

        // Información LEO (opcional)
        public string? Department { get; set; }
        public string? Rank { get; set; }
        public string? YearsOfService { get; set; }
        public string? Supervisor { get; set; }
    }

    public class UpdateFirearmLicenseStatusDto
    {
        public string Status { get; set; } = string.Empty;
        public string? ReviewedBy { get; set; }
        public string? RejectionReason { get; set; }
    }

    public class AddCommunicationDto
    {
        public string Message { get; set; } = string.Empty;
        public string MessageType { get; set; } = "custom"; // custom, approved, rejected, corrections, pending-user
        public string Sender { get; set; } = "admin";
    }
}
