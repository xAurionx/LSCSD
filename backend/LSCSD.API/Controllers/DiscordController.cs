using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using LSCSD.Application.Interfaces;
using LSCSD.Application.DTOs;
using LSCSD.Domain.Interfaces;
using LSCSD.Domain.Entities;

namespace LSCSD.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class DiscordController : ControllerBase
{
    private readonly IDiscordBotService _discordBotService;
    private readonly IFirearmLicenseService _firearmLicenseService;
    private readonly ILogger<DiscordController> _logger;

    public DiscordController(
        IDiscordBotService discordBotService,
        IFirearmLicenseService firearmLicenseService,
        ILogger<DiscordController> logger)
    {
        _discordBotService = discordBotService;
        _firearmLicenseService = firearmLicenseService;
        _logger = logger;
    }

    /// <summary>
    /// Send a direct message to a Discord user
    /// </summary>
    [Authorize]
    [HttpPost("send-message")]
    public async Task<IActionResult> SendDirectMessage([FromBody] SendDiscordMessageDto dto)
    {
        try
        {
            if (string.IsNullOrWhiteSpace(dto.DiscordId))
            {
                return BadRequest(new { message = "Discord ID is required" });
            }

            if (string.IsNullOrWhiteSpace(dto.Message))
            {
                return BadRequest(new { message = "Message content is required" });
            }

            var success = await _discordBotService.SendDirectMessageAsync(dto.DiscordId, dto.Message);

            if (success)
            {
                return Ok(new { message = "Message sent successfully" });
            }

            return StatusCode(500, new { message = "Failed to send message to Discord" });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error sending Discord message");
            return StatusCode(500, new { message = "Internal server error", error = ex.Message });
        }
    }

    /// <summary>
    /// Send an embed message to a Discord user
    /// </summary>
    [Authorize]
    [HttpPost("send-embed")]
    public async Task<IActionResult> SendEmbedMessage([FromBody] SendDiscordEmbedDto dto)
    {
        try
        {
            if (string.IsNullOrWhiteSpace(dto.DiscordId))
            {
                return BadRequest(new { message = "Discord ID is required" });
            }

            if (string.IsNullOrWhiteSpace(dto.Title) && string.IsNullOrWhiteSpace(dto.Description))
            {
                return BadRequest(new { message = "Title or description is required" });
            }

            var success = await _discordBotService.SendEmbedMessageAsync(
                dto.DiscordId, 
                dto.Title ?? "LSCSD Notification", 
                dto.Description ?? "", 
                dto.Color ?? "5865F2"
            );

            if (success)
            {
                return Ok(new { message = "Embed message sent successfully" });
            }

            return StatusCode(500, new { message = "Failed to send embed message to Discord" });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error sending Discord embed message");
            return StatusCode(500, new { message = "Internal server error", error = ex.Message });
        }
    }

    /// <summary>
    /// Receive a message from Discord bot (user DM reply)
    /// This endpoint is called by the Discord bot when a user sends a DM
    /// </summary>
    [AllowAnonymous] // El bot no tiene token JWT
    [HttpPost("receive-message")]
    public async Task<IActionResult> ReceiveMessage([FromBody] ReceiveDiscordMessageDto dto)
    {
        try
        {
            _logger.LogInformation("📩 Mensaje recibido del bot - Usuario: {Username} ({Id})", 
                dto.DiscordUsername, dto.DiscordId);

            if (string.IsNullOrWhiteSpace(dto.DiscordId) || string.IsNullOrWhiteSpace(dto.Message))
            {
                return BadRequest(new { success = false, message = "Discord ID and message are required" });
            }

            // Buscar solicitud activa del usuario por Discord ID
            var activeApplication = await _firearmLicenseService.GetActiveApplicationByDiscordIdAsync(dto.DiscordId);

            if (activeApplication == null)
            {
                _logger.LogWarning("⚠️ No se encontró solicitud activa para el usuario {DiscordId}", dto.DiscordId);
                
                return Ok(new 
                { 
                    success = false, 
                    message = "No active application found",
                    autoReply = "No tienes ninguna solicitud activa que requiera tu respuesta. Si tienes una solicitud pendiente, espera instrucciones del departamento."
                });
            }

            // Validar que la solicitud no esté en estado final
            var finalStatuses = new[] { "processed", "rejected", "banned" };
            if (finalStatuses.Contains(activeApplication.Status.ToLower()))
            {
                _logger.LogWarning("⚠️ Solicitud {Id} está en estado final: {Status}", activeApplication.Id, activeApplication.Status);
                
                return Ok(new
                {
                    success = false,
                    message = "Application is in final status",
                    autoReply = $"Tu solicitud ya ha sido {(activeApplication.Status.ToLower() == "processed" ? "procesada y completada" : "finalizada")}. No puedes enviar más mensajes a esta solicitud."
                });
            }

            // Guardar el mensaje en la comunicación de la solicitud
            var communicationData = new 
            {
                message = dto.Message,
                messageType = "user_reply",
                sender = dto.DiscordUsername,
                timestamp = dto.Timestamp
            };

            await _firearmLicenseService.AddCommunicationAsync(
                activeApplication.Id, 
                dto.Message, 
                "user_reply", 
                dto.DiscordUsername
            );

            // Cambiar el estado a "rectified" si la solicitud estaba en "correction"
            if (activeApplication.Status.ToLower() == "correction")
            {
                await _firearmLicenseService.UpdateStatusAsync(
                    activeApplication.Id,
                    "rectified",
                    activeApplication.ReviewedBy ?? "System",
                    null
                );
                _logger.LogInformation("✅ Estado de solicitud #{Id} cambiado a 'rectified'", activeApplication.Id);
            }

            _logger.LogInformation("✅ Mensaje guardado en solicitud #{Id}", activeApplication.Id);

            return Ok(new 
            { 
                success = true, 
                message = "Message saved successfully",
                applicationId = activeApplication.Id,
                autoReply = (string?)null // Opcional: mensaje automático de confirmación
            });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error recibiendo mensaje de Discord");
            return StatusCode(500, new 
            { 
                success = false, 
                message = "Internal server error", 
                error = ex.Message 
            });
        }
    }
}
