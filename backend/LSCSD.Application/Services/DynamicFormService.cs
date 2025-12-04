using LSCSD.Application.DTOs;
using LSCSD.Application.Interfaces;
using LSCSD.Domain.Entities;
using LSCSD.Domain.Interfaces;

namespace LSCSD.Application.Services
{
    public class DynamicFormService : IDynamicFormService
    {
        private readonly IRepository<DynamicForm> _formRepository;
        private readonly IRepository<FormSubmission> _submissionRepository;

        public DynamicFormService(
            IRepository<DynamicForm> formRepository,
            IRepository<FormSubmission> submissionRepository)
        {
            _formRepository = formRepository;
            _submissionRepository = submissionRepository;
        }

        // Form Management
        public async Task<DynamicFormResponseDto> CreateFormAsync(CreateDynamicFormDto dto, string userId)
        {
            var form = new DynamicForm
            {
                Title = dto.Title,
                Description = dto.Description,
                Category = dto.Category,
                Fields = dto.Fields.Select((f, index) => new FormField
                {
                    Id = f.Id,
                    Type = f.Type,
                    Label = f.Label,
                    Placeholder = f.Placeholder,
                    Required = f.Required,
                    Options = f.Options,
                    Validation = new FieldValidation
                    {
                        MinLength = f.Validation.MinLength,
                        MaxLength = f.Validation.MaxLength,
                        Min = f.Validation.Min,
                        Max = f.Validation.Max,
                        Pattern = f.Validation.Pattern,
                        CustomMessage = f.Validation.CustomMessage
                    },
                    Order = index
                }).ToList(),
                Settings = new FormSettings
                {
                    RequireAuth = dto.Settings.RequireAuth,
                    AllowAnonymous = dto.Settings.AllowAnonymous,
                    NotifyOnSubmit = dto.Settings.NotifyOnSubmit,
                    MaxSubmissions = dto.Settings.MaxSubmissions,
                    NotificationEmails = dto.Settings.NotificationEmails,
                    CloseDate = dto.Settings.CloseDate,
                    SuccessMessage = dto.Settings.SuccessMessage,
                    AllowEdit = dto.Settings.AllowEdit,
                    ShowSubmissionNumber = dto.Settings.ShowSubmissionNumber
                },
                Status = "active",
                CreatedBy = userId
            };

            var created = await _formRepository.CreateAsync(form);
            return MapToResponseDto(created);
        }

        public async Task<DynamicFormResponseDto?> GetFormByIdAsync(string id)
        {
            var form = await _formRepository.GetByIdAsync(id);
            return form != null ? MapToResponseDto(form) : null;
        }

        public async Task<IEnumerable<DynamicFormSummaryDto>> GetAllFormsAsync(FormQueryDto? query = null)
        {
            var forms = await _formRepository.GetAllAsync();

            // Apply filters
            if (query != null)
            {
                if (!string.IsNullOrEmpty(query.Category))
                    forms = forms.Where(f => f.Category == query.Category);

                if (!string.IsNullOrEmpty(query.Status))
                    forms = forms.Where(f => f.Status == query.Status);

                if (!string.IsNullOrEmpty(query.Search))
                {
                    var searchLower = query.Search.ToLower();
                    forms = forms.Where(f =>
                        f.Title.ToLower().Contains(searchLower) ||
                        f.Description.ToLower().Contains(searchLower));
                }

                // Pagination
                forms = forms
                    .Skip((query.Page - 1) * query.PageSize)
                    .Take(query.PageSize);
            }

            return forms.Select(f => new DynamicFormSummaryDto
            {
                Id = f.Id,
                Title = f.Title,
                Description = f.Description,
                Category = f.Category,
                FieldsCount = f.Fields.Count,
                SubmissionsCount = f.SubmissionsCount,
                Status = f.Status,
                CreatedAt = f.CreatedAt
            });
        }

        public async Task<DynamicFormResponseDto?> UpdateFormAsync(string id, UpdateDynamicFormDto dto, string userId)
        {
            var form = await _formRepository.GetByIdAsync(id);
            if (form == null) return null;

            if (!string.IsNullOrEmpty(dto.Title))
                form.Title = dto.Title;

            if (!string.IsNullOrEmpty(dto.Description))
                form.Description = dto.Description;

            if (!string.IsNullOrEmpty(dto.Category))
                form.Category = dto.Category;

            if (dto.Fields != null)
            {
                form.Fields = dto.Fields.Select((f, index) => new FormField
                {
                    Id = f.Id,
                    Type = f.Type,
                    Label = f.Label,
                    Placeholder = f.Placeholder,
                    Required = f.Required,
                    Options = f.Options,
                    Validation = new FieldValidation
                    {
                        MinLength = f.Validation.MinLength,
                        MaxLength = f.Validation.MaxLength,
                        Min = f.Validation.Min,
                        Max = f.Validation.Max,
                        Pattern = f.Validation.Pattern,
                        CustomMessage = f.Validation.CustomMessage
                    },
                    Order = index
                }).ToList();
            }

            if (dto.Settings != null)
            {
                form.Settings = new FormSettings
                {
                    RequireAuth = dto.Settings.RequireAuth,
                    AllowAnonymous = dto.Settings.AllowAnonymous,
                    NotifyOnSubmit = dto.Settings.NotifyOnSubmit,
                    MaxSubmissions = dto.Settings.MaxSubmissions,
                    NotificationEmails = dto.Settings.NotificationEmails,
                    CloseDate = dto.Settings.CloseDate,
                    SuccessMessage = dto.Settings.SuccessMessage,
                    AllowEdit = dto.Settings.AllowEdit,
                    ShowSubmissionNumber = dto.Settings.ShowSubmissionNumber
                };
            }

            if (!string.IsNullOrEmpty(dto.Status))
                form.Status = dto.Status;

            form.UpdatedBy = userId;
            form.UpdatedAt = DateTime.UtcNow;

            await _formRepository.UpdateAsync(id, form);
            return MapToResponseDto(form);
        }

        public async Task<bool> DeleteFormAsync(string id)
        {
            return await _formRepository.DeleteAsync(id);
        }

        public async Task<bool> ChangeFormStatusAsync(string id, string status)
        {
            var form = await _formRepository.GetByIdAsync(id);
            if (form == null) return false;

            form.Status = status;
            form.UpdatedAt = DateTime.UtcNow;

            return await _formRepository.UpdateAsync(id, form);
        }

        // Submission Management
        public async Task<FormSubmissionResponseDto> SubmitFormAsync(
            CreateFormSubmissionDto dto,
            string? userId,
            string? userName,
            string? ipAddress,
            string? userAgent)
        {
            var form = await _formRepository.GetByIdAsync(dto.FormId);
            if (form == null)
                throw new Exception("Formulario no encontrado");

            if (form.Status != "active")
                throw new Exception("El formulario no está activo");

            if (form.Settings.CloseDate.HasValue && form.Settings.CloseDate.Value < DateTime.UtcNow)
                throw new Exception("El formulario está cerrado");

            if (form.Settings.MaxSubmissions > 0 && form.SubmissionsCount >= form.Settings.MaxSubmissions)
                throw new Exception("Se ha alcanzado el límite de respuestas");

            var submission = new FormSubmission
            {
                FormId = dto.FormId,
                FormTitle = form.Title,
                Responses = dto.Responses.Select(r =>
                {
                    var field = form.Fields.FirstOrDefault(f => f.Id == r.FieldId);
                    return new FieldResponse
                    {
                        FieldId = r.FieldId,
                        FieldLabel = field?.Label ?? "",
                        FieldType = field?.Type ?? "",
                        Value = r.Value,
                        FileUrl = r.FileUrl,
                        FileName = r.FileName
                    };
                }).ToList(),
                SubmittedBy = userId,
                SubmittedByName = userName,
                IsAnonymous = dto.IsAnonymous,
                IpAddress = ipAddress,
                UserAgent = userAgent,
                Status = "submitted"
            };

            var created = await _submissionRepository.CreateAsync(submission);

            // Update submission count
            form.SubmissionsCount++;
            await _formRepository.UpdateAsync(form.Id, form);

            return MapToSubmissionResponseDto(created);
        }

        public async Task<FormSubmissionResponseDto?> GetSubmissionByIdAsync(string id)
        {
            var submission = await _submissionRepository.GetByIdAsync(id);
            return submission != null ? MapToSubmissionResponseDto(submission) : null;
        }

        public async Task<IEnumerable<FormSubmissionResponseDto>> GetFormSubmissionsAsync(
            string formId,
            SubmissionQueryDto? query = null)
        {
            var submissions = await _submissionRepository.FindAsync(s => s.FormId == formId);

            submissions = ApplySubmissionFilters(submissions, query);

            return submissions.Select(MapToSubmissionResponseDto);
        }

        public async Task<IEnumerable<FormSubmissionResponseDto>> GetAllSubmissionsAsync(SubmissionQueryDto? query = null)
        {
            var submissions = await _submissionRepository.GetAllAsync();
            
            submissions = ApplySubmissionFilters(submissions, query);

            return submissions.Select(MapToSubmissionResponseDto);
        }

        public async Task<FormSubmissionResponseDto?> ReviewSubmissionAsync(
            string id,
            ReviewSubmissionDto dto,
            string reviewerId)
        {
            var submission = await _submissionRepository.GetByIdAsync(id);
            if (submission == null) return null;

            submission.Status = dto.Status;
            submission.ReviewNotes = dto.ReviewNotes;
            submission.ReviewedBy = reviewerId;
            submission.ReviewedAt = DateTime.UtcNow;
            submission.UpdatedAt = DateTime.UtcNow;

            await _submissionRepository.UpdateAsync(id, submission);
            return MapToSubmissionResponseDto(submission);
        }

        public async Task<bool> DeleteSubmissionAsync(string id)
        {
            var submission = await _submissionRepository.GetByIdAsync(id);
            if (submission == null) return false;

            // Decrement submission count
            var form = await _formRepository.GetByIdAsync(submission.FormId);
            if (form != null)
            {
                form.SubmissionsCount = Math.Max(0, form.SubmissionsCount - 1);
                await _formRepository.UpdateAsync(form.Id, form);
            }

            return await _submissionRepository.DeleteAsync(id);
        }

        // Statistics
        public async Task<FormStatisticsDto> GetFormStatisticsAsync(string formId)
        {
            var form = await _formRepository.GetByIdAsync(formId);
            if (form == null)
                throw new Exception("Formulario no encontrado");

            var submissions = await _submissionRepository.FindAsync(s => s.FormId == formId);
            var submissionsList = submissions.ToList();

            return new FormStatisticsDto
            {
                FormId = formId,
                FormTitle = form.Title,
                TotalSubmissions = submissionsList.Count,
                SubmittedCount = submissionsList.Count(s => s.Status == "submitted"),
                ReviewedCount = submissionsList.Count(s => s.Status == "reviewed"),
                ApprovedCount = submissionsList.Count(s => s.Status == "approved"),
                RejectedCount = submissionsList.Count(s => s.Status == "rejected"),
                LastSubmissionDate = submissionsList.Any() ? submissionsList.Max(s => s.CreatedAt) : null
            };
        }

        public async Task<DashboardStatisticsDto> GetDashboardStatisticsAsync()
        {
            var forms = (await _formRepository.GetAllAsync()).ToList();
            var submissions = (await _submissionRepository.GetAllAsync()).ToList();

            return new DashboardStatisticsDto
            {
                TotalForms = forms.Count,
                ActiveForms = forms.Count(f => f.Status == "active"),
                TotalSubmissions = submissions.Count,
                PendingReviews = submissions.Count(s => s.Status == "submitted"),
                TopForms = forms
                    .OrderByDescending(f => f.SubmissionsCount)
                    .Take(5)
                    .Select(f => new FormSummaryStatDto
                    {
                        FormId = f.Id,
                        FormTitle = f.Title,
                        SubmissionsCount = f.SubmissionsCount
                    }).ToList(),
                RecentSubmissions = submissions
                    .OrderByDescending(s => s.CreatedAt)
                    .Take(10)
                    .Select(s => new RecentSubmissionDto
                    {
                        Id = s.Id,
                        FormTitle = s.FormTitle,
                        SubmittedByName = s.SubmittedByName,
                        CreatedAt = s.CreatedAt,
                        Status = s.Status
                    }).ToList()
            };
        }

        // Helper Methods
        private IEnumerable<FormSubmission> ApplySubmissionFilters(
            IEnumerable<FormSubmission> submissions,
            SubmissionQueryDto? query)
        {
            if (query == null) return submissions;

            if (!string.IsNullOrEmpty(query.Status))
                submissions = submissions.Where(s => s.Status == query.Status);

            if (query.FromDate.HasValue)
                submissions = submissions.Where(s => s.CreatedAt >= query.FromDate.Value);

            if (query.ToDate.HasValue)
                submissions = submissions.Where(s => s.CreatedAt <= query.ToDate.Value);

            submissions = submissions
                .OrderByDescending(s => s.CreatedAt)
                .Skip((query.Page - 1) * query.PageSize)
                .Take(query.PageSize);

            return submissions;
        }

        private DynamicFormResponseDto MapToResponseDto(DynamicForm form)
        {
            return new DynamicFormResponseDto
            {
                Id = form.Id,
                Title = form.Title,
                Description = form.Description,
                Category = form.Category,
                Fields = form.Fields.OrderBy(f => f.Order).Select(f => new FormFieldDto
                {
                    Id = f.Id,
                    Type = f.Type,
                    Label = f.Label,
                    Placeholder = f.Placeholder,
                    Required = f.Required,
                    Options = f.Options,
                    Validation = new FieldValidationDto
                    {
                        MinLength = f.Validation.MinLength,
                        MaxLength = f.Validation.MaxLength,
                        Min = f.Validation.Min,
                        Max = f.Validation.Max,
                        Pattern = f.Validation.Pattern,
                        CustomMessage = f.Validation.CustomMessage
                    }
                }).ToList(),
                Settings = new FormSettingsDto
                {
                    RequireAuth = form.Settings.RequireAuth,
                    AllowAnonymous = form.Settings.AllowAnonymous,
                    NotifyOnSubmit = form.Settings.NotifyOnSubmit,
                    MaxSubmissions = form.Settings.MaxSubmissions,
                    NotificationEmails = form.Settings.NotificationEmails,
                    CloseDate = form.Settings.CloseDate,
                    SuccessMessage = form.Settings.SuccessMessage,
                    AllowEdit = form.Settings.AllowEdit,
                    ShowSubmissionNumber = form.Settings.ShowSubmissionNumber
                },
                Status = form.Status,
                SubmissionsCount = form.SubmissionsCount,
                CreatedBy = form.CreatedBy,
                CreatedAt = form.CreatedAt,
                UpdatedAt = form.UpdatedAt
            };
        }

        private FormSubmissionResponseDto MapToSubmissionResponseDto(FormSubmission submission)
        {
            return new FormSubmissionResponseDto
            {
                Id = submission.Id,
                FormId = submission.FormId,
                FormTitle = submission.FormTitle,
                Responses = submission.Responses.Select(r => new FieldResponseDetailsDto
                {
                    FieldId = r.FieldId,
                    FieldLabel = r.FieldLabel,
                    FieldType = r.FieldType,
                    Value = r.Value,
                    FileUrl = r.FileUrl,
                    FileName = r.FileName
                }).ToList(),
                SubmittedByName = submission.SubmittedByName,
                IsAnonymous = submission.IsAnonymous,
                Status = submission.Status,
                CreatedAt = submission.CreatedAt,
                ReviewedBy = submission.ReviewedBy,
                ReviewedAt = submission.ReviewedAt,
                ReviewNotes = submission.ReviewNotes
            };
        }
    }
}
