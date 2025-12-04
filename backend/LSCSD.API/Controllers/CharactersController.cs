using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using LSCSD.Application.DTOs;
using LSCSD.Application.Interfaces;
using System.Security.Claims;

namespace LSCSD.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CharactersController : ControllerBase
    {
        private readonly ICharacterService _characterService;
        private readonly ILogger<CharactersController> _logger;

        public CharactersController(ICharacterService characterService, ILogger<CharactersController> logger)
        {
            _characterService = characterService;
            _logger = logger;
        }

        /// <summary>
        /// Create a new character (requires authentication)
        /// </summary>
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> CreateCharacter([FromBody] CreateCharacterDto dto)
        {
            try
            {
                var userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
                var discordId = User.FindFirst("DiscordId")?.Value;

                if (string.IsNullOrEmpty(userId))
                {
                    return Unauthorized(new { success = false, message = "Usuario no autenticado" });
                }

                var character = await _characterService.CreateCharacterAsync(dto, userId, discordId ?? "");

                return Ok(new
                {
                    success = true,
                    message = "Personaje creado exitosamente",
                    data = character
                });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error al crear personaje");
                return BadRequest(new
                {
                    success = false,
                    message = "Error al crear el personaje",
                    error = ex.Message
                });
            }
        }

        /// <summary>
        /// Get all characters for the authenticated user
        /// </summary>
        [HttpGet("my-characters")]
        [Authorize]
        public async Task<IActionResult> GetMyCharacters()
        {
            try
            {
                var userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

                if (string.IsNullOrEmpty(userId))
                {
                    return Unauthorized(new { success = false, message = "Usuario no autenticado" });
                }

                var characters = await _characterService.GetCharactersByUserIdAsync(userId);

                return Ok(new
                {
                    success = true,
                    data = characters
                });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error al obtener personajes del usuario");
                return BadRequest(new
                {
                    success = false,
                    message = "Error al obtener los personajes",
                    error = ex.Message
                });
            }
        }

        /// <summary>
        /// Get character by ID
        /// </summary>
        [HttpGet("{id}")]
        public async Task<IActionResult> GetCharacterById(string id)
        {
            try
            {
                var character = await _characterService.GetCharacterByIdAsync(id);

                if (character == null)
                {
                    return NotFound(new { success = false, message = "Personaje no encontrado" });
                }

                return Ok(new
                {
                    success = true,
                    data = character
                });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error al obtener personaje");
                return BadRequest(new
                {
                    success = false,
                    message = "Error al obtener el personaje",
                    error = ex.Message
                });
            }
        }

        /// <summary>
        /// Get all characters (Admin only)
        /// </summary>
        [HttpGet]
        [Authorize(Roles = "Officer")]
        public async Task<IActionResult> GetAllCharacters()
        {
            try
            {
                var characters = await _characterService.GetAllCharactersAsync();

                return Ok(new
                {
                    success = true,
                    data = characters
                });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error al obtener todos los personajes");
                return BadRequest(new
                {
                    success = false,
                    message = "Error al obtener los personajes",
                    error = ex.Message
                });
            }
        }
    }
}
