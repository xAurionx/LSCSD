namespace LSCSD.Application.DTOs
{
    // DTO para crear solicitud de licencia
    public class CreateFirearmLicenseDto
    {
        // Información del Usuario (auto-populated desde frontend)
        public string UserId { get; set; } = string.Empty;
        public string Username { get; set; } = string.Empty;
        public string CharacterId { get; set; } = string.Empty;
        public string CharacterName { get; set; } = string.Empty;
        public string LicenseType { get; set; } = string.Empty;

        // Campos IC (In Character)
        public string Reason { get; set; } = string.Empty;
        public string CurrentOccupation { get; set; } = string.Empty;
        public List<PersonalReferenceDto> PersonalReferences { get; set; } = new();
        public string PassportPhotoUrl { get; set; } = string.Empty;
        public string PaymentProofUrl { get; set; } = string.Empty;

        // Campos OOC (Out of Character)
        public string StatsScreenshotUrl { get; set; } = string.Empty;
        public string SanctionsScreenshotUrl { get; set; } = string.Empty;
        public string HasIllegalFactionLinks { get; set; } = string.Empty; // "yes" or "no"
    }

    // DTO para referencias personales
    public class PersonalReferenceDto
    {
        public string Name { get; set; } = string.Empty;
        public string Phone { get; set; } = string.Empty;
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
