using MongoDB.Bson.Serialization.Attributes;

namespace LSCSD.Domain.Entities
{
    public class FormSubmission : BaseEntity
    {
        [BsonElement("formId")]
        public string FormId { get; set; } = string.Empty;

        [BsonElement("formTitle")]
        public string FormTitle { get; set; } = string.Empty;

        [BsonElement("responses")]
        public List<FieldResponse> Responses { get; set; } = new();

        [BsonElement("submittedBy")]
        public string? SubmittedBy { get; set; }

        [BsonElement("submittedByName")]
        public string? SubmittedByName { get; set; }

        [BsonElement("isAnonymous")]
        public bool IsAnonymous { get; set; } = false;

        [BsonElement("status")]
        public string Status { get; set; } = "submitted"; // submitted, reviewed, approved, rejected

        [BsonElement("reviewedBy")]
        public string? ReviewedBy { get; set; }

        [BsonElement("reviewedAt")]
        public DateTime? ReviewedAt { get; set; }

        [BsonElement("reviewNotes")]
        public string? ReviewNotes { get; set; }

        [BsonElement("ipAddress")]
        public string? IpAddress { get; set; }

        [BsonElement("userAgent")]
        public string? UserAgent { get; set; }
    }

    public class FieldResponse
    {
        [BsonElement("fieldId")]
        public long FieldId { get; set; }

        [BsonElement("fieldLabel")]
        public string FieldLabel { get; set; } = string.Empty;

        [BsonElement("fieldType")]
        public string FieldType { get; set; } = string.Empty;

        [BsonElement("value")]
        public object? Value { get; set; }

        [BsonElement("fileUrl")]
        public string? FileUrl { get; set; }

        [BsonElement("fileName")]
        public string? FileName { get; set; }
    }
}
