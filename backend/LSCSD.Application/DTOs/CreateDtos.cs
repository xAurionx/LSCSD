namespace LSCSD.Application.DTOs
{
    public class CreateReportDto
    {
        public string ReportType { get; set; } = string.Empty;
        public string ReporterName { get; set; } = string.Empty;
        public string ReporterPhone { get; set; } = string.Empty;
        public string ReporterEmail { get; set; } = string.Empty;
        public DateTime IncidentDate { get; set; }
        public string IncidentTime { get; set; } = string.Empty;
        public string Location { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string? WitnessName { get; set; }
        public string? WitnessContact { get; set; }
    }

    public class CreateLostWeaponDto
    {
        public string OwnerName { get; set; } = string.Empty;
        public string DiscordId { get; set; } = string.Empty;
        public string OwnerPhone { get; set; } = string.Empty;
        public string OwnerEmail { get; set; } = string.Empty;
        public string LicenseNumber { get; set; } = string.Empty;
        public string WeaponType { get; set; } = string.Empty;
        public string WeaponMake { get; set; } = string.Empty;
        public string WeaponModel { get; set; } = string.Empty;
        public string SerialNumber { get; set; } = string.Empty;
        public string Caliber { get; set; } = string.Empty;
        public DateTime LossDate { get; set; }
        public string LossLocation { get; set; } = string.Empty;
        public string Circumstances { get; set; } = string.Empty;
        public string? PoliceReportNumber { get; set; }
    }

    public class CreateContactMessageDto
    {
        public string Name { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string? Phone { get; set; }
        public string Subject { get; set; } = string.Empty;
        public string Message { get; set; } = string.Empty;
        public string MessageType { get; set; } = "General";
    }

    public class CreateNewsArticleDto
    {
        public string Title { get; set; } = string.Empty;
        public string? Subtitle { get; set; }
        public string Content { get; set; } = string.Empty;
        public string Summary { get; set; } = string.Empty;
        public string? ImageUrl { get; set; }
        public string Category { get; set; } = string.Empty;
        public string Author { get; set; } = string.Empty;
        public DateTime PublishDate { get; set; }
        public bool Featured { get; set; } = false;
        public List<string> Tags { get; set; } = new List<string>();
    }

    public class UpdateLostWeaponStatusDto
    {
        public string Status { get; set; } = string.Empty;
        public string? ReviewedBy { get; set; }
    }

    public class AddLostWeaponCommunicationDto
    {
        public string Message { get; set; } = string.Empty;
        public string MessageType { get; set; } = "custom"; // custom, found, closed, pending-user
        public string Sender { get; set; } = "admin";
    }

    public class CreateCharacterDto
    {
        public string FirstName { get; set; } = string.Empty;
        public string LastName { get; set; } = string.Empty;
        public DateTime DateOfBirth { get; set; }
        public string Address { get; set; } = string.Empty;
        public string Phone { get; set; } = string.Empty;
        public string Occupation { get; set; } = string.Empty;
        public string? Gender { get; set; }
        public string? Backstory { get; set; }
    }
}
