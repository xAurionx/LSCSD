using Microsoft.AspNetCore.Mvc;
using LSCSD.Application.DTOs;
using LSCSD.Application.Interfaces;

namespace LSCSD.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly IAuthService _authService;

        public AuthController(IAuthService authService)
        {
            _authService = authService;
        }

        /// <summary>
        /// Discord OAuth callback - Exchange authorization code for user session
        /// </summary>
        [HttpPost("discord/callback")]
        public async Task<IActionResult> DiscordCallback([FromBody] DiscordAuthDto dto)
        {
            try
            {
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
                    applicationRoles = user.ApplicationRoles,
                    discordRoles = user.DiscordRoles,
                    badgeNumber = user.BadgeNumber,
                    rank = user.Rank,
                    department = user.Department,
                    isActive = user.IsActive,
                    lastLogin = user.LastLogin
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
}
