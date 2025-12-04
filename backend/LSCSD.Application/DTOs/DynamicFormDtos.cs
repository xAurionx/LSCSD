using LSCSD.Domain.Entities;

namespace LSCSD.Application.DTOs
{
    // Create DTOs
    public class CreateDynamicFormDto
    {
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string Category { get; set; } = string.Empty;
        public List<FormFieldDto> Fields { get; set; } = new();
        public FormSettingsDto Settings { get; set; } = new();
    }

    public class FormFieldDto
    {
        public long Id { get; set; }
        public string Type { get; set; } = string.Empty;
        public string Label { get; set; } = string.Empty;
        public string Placeholder { get; set; } = string.Empty;
        public bool Required { get; set; }
        public List<string> Options { get; set; } = new();
        public FieldValidationDto Validation { get; set; } = new();
    }

    public class FieldValidationDto
    {
        public int? MinLength { get; set; }
        public int? MaxLength { get; set; }
        public double? Min { get; set; }
        public double? Max { get; set; }
        public string? Pattern { get; set; }
        public string? CustomMessage { get; set; }
    }

    public class FormSettingsDto
    {
        public bool RequireAuth { get; set; } = true;
        public bool AllowAnonymous { get; set; } = false;
        public bool NotifyOnSubmit { get; set; } = true;
        public int MaxSubmissions { get; set; } = 0;
        public List<string> NotificationEmails { get; set; } = new();
        public DateTime? CloseDate { get; set; }
        public string SuccessMessage { get; set; } = "¡Gracias por tu respuesta!";
        public bool AllowEdit { get; set; } = false;
        public bool ShowSubmissionNumber { get; set; } = true;
    }

    // Update DTOs
    public class UpdateDynamicFormDto
    {
        public string? Title { get; set; }
        public string? Description { get; set; }
        public string? Category { get; set; }
        public List<FormFieldDto>? Fields { get; set; }
        public FormSettingsDto? Settings { get; set; }
        public string? Status { get; set; }
    }

    // Response DTOs
    public class DynamicFormResponseDto
    {
        public string Id { get; set; } = string.Empty;
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string Category { get; set; } = string.Empty;
        public List<FormFieldDto> Fields { get; set; } = new();
        public FormSettingsDto Settings { get; set; } = new();
        public string Status { get; set; } = string.Empty;
        public int SubmissionsCount { get; set; }
        public string CreatedBy { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; }
        public DateTime UpdatedAt { get; set; }
    }

    public class DynamicFormSummaryDto
    {
        public string Id { get; set; } = string.Empty;
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string Category { get; set; } = string.Empty;
        public int FieldsCount { get; set; }
        public int SubmissionsCount { get; set; }
        public string Status { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; }
    }

    // Submission DTOs
    public class CreateFormSubmissionDto
    {
        public string FormId { get; set; } = string.Empty;
        public List<FieldResponseDto> Responses { get; set; } = new();
        public bool IsAnonymous { get; set; } = false;
    }

    public class FieldResponseDto
    {
        public long FieldId { get; set; }
        public object? Value { get; set; }
        public string? FileUrl { get; set; }
        public string? FileName { get; set; }
    }

    public class FormSubmissionResponseDto
    {
        public string Id { get; set; } = string.Empty;
        public string FormId { get; set; } = string.Empty;
        public string FormTitle { get; set; } = string.Empty;
        public List<FieldResponseDetailsDto> Responses { get; set; } = new();
        public string? SubmittedByName { get; set; }
        public bool IsAnonymous { get; set; }
        public string Status { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; }
        public string? ReviewedBy { get; set; }
        public DateTime? ReviewedAt { get; set; }
        public string? ReviewNotes { get; set; }
    }

    public class FieldResponseDetailsDto
    {
        public long FieldId { get; set; }
        public string FieldLabel { get; set; } = string.Empty;
        public string FieldType { get; set; } = string.Empty;
        public object? Value { get; set; }
        public string? FileUrl { get; set; }
        public string? FileName { get; set; }
    }

    public class ReviewSubmissionDto
    {
        public string Status { get; set; } = string.Empty; // reviewed, approved, rejected
        public string? ReviewNotes { get; set; }
    }

    // Query DTOs
    public class FormQueryDto
    {
        public string? Category { get; set; }
        public string? Status { get; set; }
        public string? Search { get; set; }
        public int Page { get; set; } = 1;
        public int PageSize { get; set; } = 10;
    }

    public class SubmissionQueryDto
    {
        public string? FormId { get; set; }
        public string? Status { get; set; }
        public DateTime? FromDate { get; set; }
        public DateTime? ToDate { get; set; }
        public int Page { get; set; } = 1;
        public int PageSize { get; set; } = 10;
    }
}
