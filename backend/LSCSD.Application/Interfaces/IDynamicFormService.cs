using LSCSD.Application.DTOs;

namespace LSCSD.Application.Interfaces
{
    public interface IDynamicFormService
    {
        // Form Management
        Task<DynamicFormResponseDto> CreateFormAsync(CreateDynamicFormDto dto, string userId);
        Task<DynamicFormResponseDto?> GetFormByIdAsync(string id);
        Task<IEnumerable<DynamicFormSummaryDto>> GetAllFormsAsync(FormQueryDto? query = null);
        Task<DynamicFormResponseDto?> UpdateFormAsync(string id, UpdateDynamicFormDto dto, string userId);
        Task<bool> DeleteFormAsync(string id);
        Task<bool> ChangeFormStatusAsync(string id, string status);
        
        // Submission Management
        Task<FormSubmissionResponseDto> SubmitFormAsync(CreateFormSubmissionDto dto, string? userId, string? userName, string? ipAddress, string? userAgent);
        Task<FormSubmissionResponseDto?> GetSubmissionByIdAsync(string id);
        Task<IEnumerable<FormSubmissionResponseDto>> GetFormSubmissionsAsync(string formId, SubmissionQueryDto? query = null);
        Task<IEnumerable<FormSubmissionResponseDto>> GetAllSubmissionsAsync(SubmissionQueryDto? query = null);
        Task<FormSubmissionResponseDto?> ReviewSubmissionAsync(string id, ReviewSubmissionDto dto, string reviewerId);
        Task<bool> DeleteSubmissionAsync(string id);
        
        // Statistics
        Task<FormStatisticsDto> GetFormStatisticsAsync(string formId);
        Task<DashboardStatisticsDto> GetDashboardStatisticsAsync();
    }

    public class FormStatisticsDto
    {
        public string FormId { get; set; } = string.Empty;
        public string FormTitle { get; set; } = string.Empty;
        public int TotalSubmissions { get; set; }
        public int SubmittedCount { get; set; }
        public int ReviewedCount { get; set; }
        public int ApprovedCount { get; set; }
        public int RejectedCount { get; set; }
        public DateTime? LastSubmissionDate { get; set; }
        public List<FieldStatistic> FieldStatistics { get; set; } = new();
    }

    public class FieldStatistic
    {
        public long FieldId { get; set; }
        public string FieldLabel { get; set; } = string.Empty;
        public string FieldType { get; set; } = string.Empty;
        public int ResponseCount { get; set; }
        public Dictionary<string, int>? ValueDistribution { get; set; }
    }

    public class DashboardStatisticsDto
    {
        public int TotalForms { get; set; }
        public int ActiveForms { get; set; }
        public int TotalSubmissions { get; set; }
        public int PendingReviews { get; set; }
        public List<FormSummaryStatDto> TopForms { get; set; } = new();
        public List<RecentSubmissionDto> RecentSubmissions { get; set; } = new();
    }

    public class FormSummaryStatDto
    {
        public string FormId { get; set; } = string.Empty;
        public string FormTitle { get; set; } = string.Empty;
        public int SubmissionsCount { get; set; }
    }

    public class RecentSubmissionDto
    {
        public string Id { get; set; } = string.Empty;
        public string FormTitle { get; set; } = string.Empty;
        public string? SubmittedByName { get; set; }
        public DateTime CreatedAt { get; set; }
        public string Status { get; set; } = string.Empty;
    }
}
