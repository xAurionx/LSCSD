using Microsoft.AspNetCore.Mvc;
using LSCSD.Application.DTOs;
using LSCSD.Application.Interfaces;
using LSCSD.Domain.Entities;
using LSCSD.Domain.Interfaces;
using Microsoft.AspNetCore.Authorization;

namespace LSCSD.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly IAuthService _authService;
        private readonly ILogger<AuthController> _logger;
        private readonly IConfiguration _configuration;

        public AuthController(
            IAuthService authService, 
            ILogger<AuthController> logger,
            IConfiguration configuration)
        {
            _authService = authService;
            _logger = logger;
            _configuration = configuration;
        }

        /// <summary>
        /// Get Discord OAuth URL for login
        /// </summary>
        [HttpGet("discord/login-url")]
        public IActionResult GetDiscordLoginUrl()
        {
            var clientId = _configuration["Discord:ClientId"];
            var redirectUri = _configuration["Discord:RedirectUri"];
            var scope = "identify email guilds guilds.members.read";
            
            var authUrl = $"https://discord.com/api/oauth2/authorize" +
                         $"?client_id={clientId}" +
                         $"&redirect_uri={Uri.EscapeDataString(redirectUri)}" +
                         $"&response_type=code" +
                         $"&scope={Uri.EscapeDataString(scope)}";

            return Ok(new
            {
                success = true,
                url = authUrl
            });
        }

        /// <summary>
        /// Discord OAuth callback - Exchange authorization code for user session
        /// </summary>
        [HttpPost("discord/callback")]
        public async Task<IActionResult> DiscordCallback([FromBody] DiscordAuthDto dto)
        {
            try
            {
                _logger.LogInformation("Discord callback received with code");
                
                var loginResponse = await _authService.AuthenticateWithDiscordAsync(dto);
                
                return Ok(new
                {
                    success = true,
                    message = "Autenticación exitosa",
                    data = loginResponse
                });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error en autenticación con Discord");
                
                return BadRequest(new
                {
                    success = false,
                    message = "Error en la autenticación con Discord",
                    error = ex.Message
                });
            }
        }

        /// <summary>
        /// Refresh user access token
        /// </summary>
        [HttpPost("refresh")]
        public async Task<IActionResult> RefreshToken([FromBody] RefreshTokenDto dto)
        {
            var result = await _authService.RefreshTokenAsync(dto.UserId);
            
            if (result == null)
            {
                return Unauthorized(new
                {
                    success = false,
                    message = "Token inválido o expirado"
                });
            }

            return Ok(new
            {
                success = true,
                message = "Token actualizado",
                data = result
            });
        }

        /// <summary>
        /// Logout user - Revoke tokens
        /// </summary>
        [HttpPost("logout")]
        public async Task<IActionResult> Logout([FromBody] LogoutDto dto)
        {
            var result = await _authService.RevokeTokenAsync(dto.UserId);
            
            if (!result)
            {
                return BadRequest(new
                {
                    success = false,
                    message = "Error al cerrar sesión"
                });
            }

            return Ok(new
            {
                success = true,
                message = "Sesión cerrada correctamente"
            });
        }

        /// <summary>
        /// Get user profile information
        /// </summary>
        [HttpGet("profile/{userId}")]
        public async Task<IActionResult> GetProfile(string userId)
        {
            var user = await _authService.GetUserByIdAsync(userId);
            
            if (user == null)
            {
                return NotFound(new
                {
                    success = false,
                    message = "Usuario no encontrado"
                });
            }

            return Ok(new
            {
                success = true,
                data = new
                {
                    userId = user.Id,
                    discordUsername = user.DiscordUsername,
                    discordAvatar = user.DiscordAvatar,
                    discordRoles = user.DiscordRoles,
                    isActive = user.IsActive,
                    lastLogin = user.LastLogin,
                    selectedCharacterId = user.SelectedCharacterId
                }
            });
        }

        /// <summary>
        /// Update user roles (Admin only)
        /// </summary>
        [HttpPut("roles/{userId}")]
        public async Task<IActionResult> UpdateUserRoles(string userId, [FromBody] UpdateUserRolesDto dto)
        {
            var result = await _authService.UpdateUserRolesAsync(userId, dto);
            
            if (!result)
            {
                return BadRequest(new
                {
                    success = false,
                    message = "Error al actualizar roles"
                });
            }

            return Ok(new
            {
                success = true,
                message = "Roles actualizados correctamente"
            });
        }

        /// <summary>
        /// Update user profile
        /// </summary>
        [HttpPut("profile/{userId}")]
        public async Task<IActionResult> UpdateProfile(string userId, [FromBody] UpdateUserProfileDto dto)
        {
            var result = await _authService.UpdateUserProfileAsync(userId, dto);
            
            if (!result)
            {
                return BadRequest(new
                {
                    success = false,
                    message = "Error al actualizar perfil"
                });
            }

            return Ok(new
            {
                success = true,
                message = "Perfil actualizado correctamente"
            });
        }

        /// <summary>
        /// Validate if user has specific role
        /// </summary>
        [HttpPost("validate-role")]
        public async Task<IActionResult> ValidateRole([FromBody] ValidateRoleDto dto)
        {
            var hasRole = await _authService.ValidateUserRoleAsync(dto.UserId, dto.RequiredRole);
            
            return Ok(new
            {
                success = true,
                hasRole = hasRole
            });
        }

        /// <summary>
        /// Get user permissions
        /// </summary>
        [HttpGet("permissions/{userId}")]
        public async Task<IActionResult> GetPermissions(string userId)
        {
            var permissions = await _authService.GetUserPermissionsAsync(userId);
            
            return Ok(new
            {
                success = true,
                permissions = permissions
            });
        }

        /// <summary>
        /// Get all users (for admin panel)
        /// </summary>
        [HttpGet("users")]
        public async Task<IActionResult> GetAllUsers()
        {
            try
            {
                var users = await _authService.GetAllUsersAsync();
                return Ok(users);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    success = false,
                    message = "Error al obtener usuarios",
                    error = ex.Message
                });
            }
        }

        /// <summary>
        /// Select a character for the current session
        /// </summary>
        [HttpPost("select-character")]
        [Authorize]
        public async Task<IActionResult> SelectCharacter([FromBody] SelectCharacterDto dto)
        {
            try
            {
                var userId = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;
                if (string.IsNullOrEmpty(userId))
                {
                    return Unauthorized(new { success = false, message = "Usuario no autenticado" });
                }

                var response = await _authService.SelectCharacterAsync(userId, dto.CharacterId);

                return Ok(new
                {
                    success = true,
                    message = "Personaje seleccionado correctamente",
                    data = response
                });
            }
            catch (UnauthorizedAccessException ex)
            {
                return Unauthorized(new
                {
                    success = false,
                    message = ex.Message
                });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error al seleccionar personaje");
                return StatusCode(500, new
                {
                    success = false,
                    message = "Error al seleccionar personaje",
                    error = ex.Message
                });
            }
        }

        /// <summary>
        /// TEMPORARY: Update character roles manually
        /// </summary>
        [HttpPost("update-character-roles")]
        public async Task<IActionResult> UpdateCharacterRoles([FromBody] UpdateCharacterRolesDto dto)
        {
            try
            {
                // Get character from repository
                var characterRepo = HttpContext.RequestServices.GetRequiredService<IRepository<Character>>();
                var character = await characterRepo.GetByIdAsync(dto.CharacterId);
                
                if (character == null)
                {
                    return NotFound(new { success = false, message = "Personaje no encontrado" });
                }

                // Update roles
                character.ApplicationRoles = dto.Roles;
                await characterRepo.UpdateAsync(dto.CharacterId, character);

                return Ok(new
                {
                    success = true,
                    message = "Roles actualizados correctamente",
                    data = new
                    {
                        characterId = character.Id,
                        characterName = $"{character.CharacterName} {character.CharacterLastName}",
                        roles = character.ApplicationRoles
                    }
                });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error al actualizar roles del personaje");
                return StatusCode(500, new
                {
                    success = false,
                    message = "Error al actualizar roles",
                    error = ex.Message
                });
            }
        }

        /// <summary>
        /// TEMPORARY: Update character roles by name
        /// </summary>
        [HttpPost("update-character-roles-by-name")]
        public async Task<IActionResult> UpdateCharacterRolesByName([FromBody] UpdateCharacterRolesByNameDto dto)
        {
            try
            {
                // Get character from repository
                var characterRepo = HttpContext.RequestServices.GetRequiredService<IRepository<Character>>();
                var characters = await characterRepo.FindAsync(c => 
                    c.CharacterName == dto.FirstName && c.CharacterLastName == dto.LastName);
                
                var character = characters.FirstOrDefault();
                if (character == null)
                {
                    return NotFound(new { success = false, message = $"Personaje {dto.FirstName} {dto.LastName} no encontrado" });
                }

                _logger.LogInformation($"Found character: {character.CharacterName} {character.CharacterLastName} (ID: {character.Id})");
                _logger.LogInformation($"Current roles: {string.Join(", ", character.ApplicationRoles)}");
                _logger.LogInformation($"New roles: {string.Join(", ", dto.Roles)}");

                // Update roles
                character.ApplicationRoles = dto.Roles;
                await characterRepo.UpdateAsync(character.Id!, character);

                return Ok(new
                {
                    success = true,
                    message = "Roles actualizados correctamente",
                    data = new
                    {
                        characterId = character.Id,
                        characterName = $"{character.CharacterName} {character.CharacterLastName}",
                        oldRoles = character.ApplicationRoles,
                        newRoles = dto.Roles
                    }
                });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error al actualizar roles del personaje");
                return StatusCode(500, new
                {
                    success = false,
                    message = "Error al actualizar roles",
                    error = ex.Message
                });
            }
        }

        /// <summary>
        /// TEMPORARY: Fix all characters that don't have applicationRoles field
        /// </summary>
        [HttpPost("fix-characters-roles")]
        public async Task<IActionResult> FixCharactersRoles()
        {
            try
            {
                var characterRepo = HttpContext.RequestServices.GetRequiredService<IRepository<Character>>();
                var allCharacters = await characterRepo.GetAllAsync();
                
                int updatedCount = 0;
                var results = new List<object>();

                foreach (var character in allCharacters)
                {
                    // Check if character has roles or if it's empty/null
                    if (character.ApplicationRoles == null || character.ApplicationRoles.Count == 0)
                    {
                        _logger.LogInformation($"Fixing character: {character.CharacterName} {character.CharacterLastName}");
                        
                        // Set default Citizen role
                        character.ApplicationRoles = new List<string> { "Citizen" };
                        await characterRepo.UpdateAsync(character.Id!, character);
                        
                        updatedCount++;
                        results.Add(new
                        {
                            id = character.Id,
                            name = $"{character.CharacterName} {character.CharacterLastName}",
                            rolesAdded = character.ApplicationRoles
                        });
                    }
                }

                return Ok(new
                {
                    success = true,
                    message = $"Se actualizaron {updatedCount} personajes",
                    updated = results
                });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error al corregir roles de personajes");
                return StatusCode(500, new
                {
                    success = false,
                    message = "Error al corregir roles",
                    error = ex.Message
                });
            }
        }
    }

    // Additional DTOs for controller
    public class RefreshTokenDto
    {
        public string UserId { get; set; } = string.Empty;
    }

    public class LogoutDto
    {
        public string UserId { get; set; } = string.Empty;
    }

    public class ValidateRoleDto
    {
        public string UserId { get; set; } = string.Empty;
        public string RequiredRole { get; set; } = string.Empty;
    }

    public class SelectCharacterDto
    {
        public string CharacterId { get; set; } = string.Empty;
    }

    public class UpdateCharacterRolesDto
    {
        public string CharacterId { get; set; } = string.Empty;
        public List<string> Roles { get; set; } = new List<string>();
    }

    public class UpdateCharacterRolesByNameDto
    {
        public string FirstName { get; set; } = string.Empty;
        public string LastName { get; set; } = string.Empty;
        public List<string> Roles { get; set; } = new List<string>();
    }
}
