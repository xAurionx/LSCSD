using Microsoft.AspNetCore.Mvc;
using LSCSD.Application.DTOs;
using LSCSD.Application.Interfaces;

namespace LSCSD.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ContactController : ControllerBase
    {
        private readonly IContactMessageService _contactMessageService;

        public ContactController(IContactMessageService contactMessageService)
        {
            _contactMessageService = contactMessageService;
        }

        [HttpPost]
        public async Task<IActionResult> CreateMessage([FromBody] CreateContactMessageDto dto)
        {
            try
            {
                var message = await _contactMessageService.CreateMessageAsync(dto);
                return Ok(new { success = true, message = "Mensaje enviado correctamente", data = message });
            }
            catch (Exception ex)
            {
                return BadRequest(new { success = false, message = ex.Message });
            }
        }

        [HttpGet]
        public async Task<IActionResult> GetAllMessages()
        {
            var messages = await _contactMessageService.GetAllMessagesAsync();
            return Ok(messages);
        }
    }
}
