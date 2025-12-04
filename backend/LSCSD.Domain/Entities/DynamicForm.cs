using MongoDB.Bson.Serialization.Attributes;

namespace LSCSD.Domain.Entities
{
    public class DynamicForm : BaseEntity
    {
        [BsonElement("title")]
        public string Title { get; set; } = string.Empty;

        [BsonElement("description")]
        public string Description { get; set; } = string.Empty;

        [BsonElement("category")]
        public string Category { get; set; } = string.Empty;

        [BsonElement("fields")]
        public List<FormField> Fields { get; set; } = new();

        [BsonElement("settings")]
        public FormSettings Settings { get; set; } = new();

        [BsonElement("status")]
        public string Status { get; set; } = "active"; // active, inactive, archived

        [BsonElement("submissionsCount")]
        public int SubmissionsCount { get; set; } = 0;

        [BsonElement("createdBy")]
        public string CreatedBy { get; set; } = string.Empty;

        [BsonElement("updatedBy")]
        public string? UpdatedBy { get; set; }
    }

    public class FormField
    {
        [BsonElement("id")]
        public long Id { get; set; }

        [BsonElement("type")]
        public string Type { get; set; } = string.Empty; // text, textarea, email, phone, number, date, select, radio, checkbox, file

        [BsonElement("label")]
        public string Label { get; set; } = string.Empty;

        [BsonElement("placeholder")]
        public string Placeholder { get; set; } = string.Empty;

        [BsonElement("required")]
        public bool Required { get; set; } = false;

        [BsonElement("options")]
        public List<string> Options { get; set; } = new();

        [BsonElement("validation")]
        public FieldValidation Validation { get; set; } = new();

        [BsonElement("order")]
        public int Order { get; set; }
    }

    public class FieldValidation
    {
        [BsonElement("minLength")]
        public int? MinLength { get; set; }

        [BsonElement("maxLength")]
        public int? MaxLength { get; set; }

        [BsonElement("min")]
        public double? Min { get; set; }

        [BsonElement("max")]
        public double? Max { get; set; }

        [BsonElement("pattern")]
        public string? Pattern { get; set; }

        [BsonElement("customMessage")]
        public string? CustomMessage { get; set; }
    }

    public class FormSettings
    {
        [BsonElement("requireAuth")]
        public bool RequireAuth { get; set; } = true;

        [BsonElement("allowAnonymous")]
        public bool AllowAnonymous { get; set; } = false;

        [BsonElement("notifyOnSubmit")]
        public bool NotifyOnSubmit { get; set; } = true;

        [BsonElement("maxSubmissions")]
        public int MaxSubmissions { get; set; } = 0; // 0 = unlimited

        [BsonElement("notificationEmails")]
        public List<string> NotificationEmails { get; set; } = new();

        [BsonElement("closeDate")]
        public DateTime? CloseDate { get; set; }

        [BsonElement("successMessage")]
        public string SuccessMessage { get; set; } = "¡Gracias por tu respuesta!";

        [BsonElement("allowEdit")]
        public bool AllowEdit { get; set; } = false;

        [BsonElement("showSubmissionNumber")]
        public bool ShowSubmissionNumber { get; set; } = true;
    }
}
