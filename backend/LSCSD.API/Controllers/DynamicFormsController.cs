using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using LSCSD.Application.DTOs;
using LSCSD.Application.Interfaces;
using System.Security.Claims;

namespace LSCSD.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class DynamicFormsController : ControllerBase
    {
        private readonly IDynamicFormService _formService;
        private readonly ILogger<DynamicFormsController> _logger;

        public DynamicFormsController(
            IDynamicFormService formService,
            ILogger<DynamicFormsController> logger)
        {
            _formService = formService;
            _logger = logger;
        }

        // Form Management Endpoints

        [HttpPost]
        [Authorize]
        public async Task<ActionResult<DynamicFormResponseDto>> CreateForm([FromBody] CreateDynamicFormDto dto)
        {
            try
            {
                var userId = User.FindFirstValue(ClaimTypes.NameIdentifier) ?? "system";
                var form = await _formService.CreateFormAsync(dto, userId);
                return Ok(form);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error creating form");
                return BadRequest(new { message = ex.Message });
            }
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<DynamicFormSummaryDto>>> GetAllForms([FromQuery] FormQueryDto? query)
        {
            try
            {
                var forms = await _formService.GetAllFormsAsync(query);
                return Ok(forms);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error getting forms");
                return BadRequest(new { message = ex.Message });
            }
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<DynamicFormResponseDto>> GetFormById(string id)
        {
            try
            {
                var form = await _formService.GetFormByIdAsync(id);
                if (form == null)
                    return NotFound(new { message = "Formulario no encontrado" });

                return Ok(form);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error getting form by id: {Id}", id);
                return BadRequest(new { message = ex.Message });
            }
        }

        [HttpPut("{id}")]
        [Authorize]
        public async Task<ActionResult<DynamicFormResponseDto>> UpdateForm(string id, [FromBody] UpdateDynamicFormDto dto)
        {
            try
            {
                var userId = User.FindFirstValue(ClaimTypes.NameIdentifier) ?? "system";
                var form = await _formService.UpdateFormAsync(id, dto, userId);
                
                if (form == null)
                    return NotFound(new { message = "Formulario no encontrado" });

                return Ok(form);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error updating form: {Id}", id);
                return BadRequest(new { message = ex.Message });
            }
        }

        [HttpDelete("{id}")]
        [Authorize]
        public async Task<ActionResult> DeleteForm(string id)
        {
            try
            {
                var result = await _formService.DeleteFormAsync(id);
                if (!result)
                    return NotFound(new { message = "Formulario no encontrado" });

                return Ok(new { message = "Formulario eliminado correctamente" });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error deleting form: {Id}", id);
                return BadRequest(new { message = ex.Message });
            }
        }

        [HttpPatch("{id}/status")]
        [Authorize]
        public async Task<ActionResult> ChangeFormStatus(string id, [FromBody] ChangeStatusDto dto)
        {
            try
            {
                var result = await _formService.ChangeFormStatusAsync(id, dto.Status);
                if (!result)
                    return NotFound(new { message = "Formulario no encontrado" });

                return Ok(new { message = "Estado actualizado correctamente" });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error changing form status: {Id}", id);
                return BadRequest(new { message = ex.Message });
            }
        }

        // Submission Endpoints

        [HttpPost("submit")]
        public async Task<ActionResult<FormSubmissionResponseDto>> SubmitForm([FromBody] CreateFormSubmissionDto dto)
        {
            try
            {
                var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
                var userName = User.FindFirstValue(ClaimTypes.Name);
                var ipAddress = HttpContext.Connection.RemoteIpAddress?.ToString();
                var userAgent = Request.Headers["User-Agent"].ToString();

                var submission = await _formService.SubmitFormAsync(dto, userId, userName, ipAddress, userAgent);
                return Ok(submission);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error submitting form");
                return BadRequest(new { message = ex.Message });
            }
        }

        [HttpGet("{formId}/submissions")]
        [Authorize]
        public async Task<ActionResult<IEnumerable<FormSubmissionResponseDto>>> GetFormSubmissions(
            string formId,
            [FromQuery] SubmissionQueryDto? query)
        {
            try
            {
                var submissions = await _formService.GetFormSubmissionsAsync(formId, query);
                return Ok(submissions);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error getting form submissions: {FormId}", formId);
                return BadRequest(new { message = ex.Message });
            }
        }

        [HttpGet("submissions")]
        [Authorize]
        public async Task<ActionResult<IEnumerable<FormSubmissionResponseDto>>> GetAllSubmissions(
            [FromQuery] SubmissionQueryDto? query)
        {
            try
            {
                var submissions = await _formService.GetAllSubmissionsAsync(query);
                return Ok(submissions);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error getting all submissions");
                return BadRequest(new { message = ex.Message });
            }
        }

        [HttpGet("submissions/{id}")]
        [Authorize]
        public async Task<ActionResult<FormSubmissionResponseDto>> GetSubmissionById(string id)
        {
            try
            {
                var submission = await _formService.GetSubmissionByIdAsync(id);
                if (submission == null)
                    return NotFound(new { message = "Respuesta no encontrada" });

                return Ok(submission);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error getting submission: {Id}", id);
                return BadRequest(new { message = ex.Message });
            }
        }

        [HttpPatch("submissions/{id}/review")]
        [Authorize]
        public async Task<ActionResult<FormSubmissionResponseDto>> ReviewSubmission(
            string id,
            [FromBody] ReviewSubmissionDto dto)
        {
            try
            {
                var reviewerId = User.FindFirstValue(ClaimTypes.NameIdentifier) ?? "system";
                var submission = await _formService.ReviewSubmissionAsync(id, dto, reviewerId);
                
                if (submission == null)
                    return NotFound(new { message = "Respuesta no encontrada" });

                return Ok(submission);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error reviewing submission: {Id}", id);
                return BadRequest(new { message = ex.Message });
            }
        }

        [HttpDelete("submissions/{id}")]
        [Authorize]
        public async Task<ActionResult> DeleteSubmission(string id)
        {
            try
            {
                var result = await _formService.DeleteSubmissionAsync(id);
                if (!result)
                    return NotFound(new { message = "Respuesta no encontrada" });

                return Ok(new { message = "Respuesta eliminada correctamente" });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error deleting submission: {Id}", id);
                return BadRequest(new { message = ex.Message });
            }
        }

        // Statistics Endpoints

        [HttpGet("{formId}/statistics")]
        [Authorize]
        public async Task<ActionResult<FormStatisticsDto>> GetFormStatistics(string formId)
        {
            try
            {
                var stats = await _formService.GetFormStatisticsAsync(formId);
                return Ok(stats);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error getting form statistics: {FormId}", formId);
                return BadRequest(new { message = ex.Message });
            }
        }

        [HttpGet("dashboard/statistics")]
        [Authorize]
        public async Task<ActionResult<DashboardStatisticsDto>> GetDashboardStatistics()
        {
            try
            {
                var stats = await _formService.GetDashboardStatisticsAsync();
                return Ok(stats);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error getting dashboard statistics");
                return BadRequest(new { message = ex.Message });
            }
        }
    }

    public class ChangeStatusDto
    {
        public string Status { get; set; } = string.Empty;
    }
}
