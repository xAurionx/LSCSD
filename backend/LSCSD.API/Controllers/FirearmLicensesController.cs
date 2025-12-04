using Microsoft.AspNetCore.Mvc;
using LSCSD.Application.DTOs;
using LSCSD.Application.Interfaces;

namespace LSCSD.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class FirearmLicensesController : ControllerBase
    {
        private readonly IFirearmLicenseService _licenseService;

        public FirearmLicensesController(IFirearmLicenseService licenseService)
        {
            _licenseService = licenseService;
        }

        [HttpPost]
        public async Task<IActionResult> CreateApplication([FromBody] CreateFirearmLicenseDto dto)
        {
            try
            {
                var application = await _licenseService.CreateApplicationAsync(dto);
                return CreatedAtAction(nameof(GetApplication), new { id = application.Id }, application);
            }
            catch (Exception ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetApplication(string id)
        {
            var application = await _licenseService.GetApplicationByIdAsync(id);
            if (application == null)
                return NotFound();
            
            return Ok(application);
        }

        [HttpGet]
        public async Task<IActionResult> GetAllApplications()
        {
            var applications = await _licenseService.GetAllApplicationsAsync();
            return Ok(applications);
        }

        [HttpGet("type/{licenseType}")]
        public async Task<IActionResult> GetApplicationsByType(string licenseType)
        {
            var applications = await _licenseService.GetApplicationsByTypeAsync(licenseType);
            return Ok(applications);
        }

        [HttpGet("status/{status}")]
        public async Task<IActionResult> GetApplicationsByStatus(string status)
        {
            var applications = await _licenseService.GetApplicationsByStatusAsync(status);
            return Ok(applications);
        }

        [HttpGet("my-applications/{characterId}")]
        public async Task<IActionResult> GetMyApplications(string characterId)
        {
            try
            {
                var applications = await _licenseService.GetApplicationsByCharacterIdAsync(characterId);
                return Ok(applications);
            }
            catch (Exception ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }

        [HttpPut("{id}/status")]
        public async Task<IActionResult> UpdateApplicationStatus(string id, [FromBody] UpdateFirearmLicenseStatusDto dto)
        {
            var application = await _licenseService.UpdateApplicationStatusAsync(id, dto);
            if (application == null)
                return NotFound();
            
            return Ok(application);
        }

        [HttpPost("{id}/communication")]
        public async Task<IActionResult> AddCommunication(string id, [FromBody] AddCommunicationDto dto)
        {
            var application = await _licenseService.AddCommunicationAsync(id, dto);
            if (application == null)
                return NotFound();
            
            return Ok(application);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteApplication(string id)
        {
            await _licenseService.DeleteApplicationAsync(id);
            return NoContent();
        }
    }
}
