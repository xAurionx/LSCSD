using LSCSD.Application.DTOs;
using LSCSD.Domain.Entities;

namespace LSCSD.Application.Interfaces
{
    public interface IAuthService
    {
        // Discord OAuth Flow
        Task<LoginResponseDto> AuthenticateWithDiscordAsync(DiscordAuthDto authDto);
        
        // Token Management
        Task<LoginResponseDto?> RefreshTokenAsync(string userId);
        Task<bool> RevokeTokenAsync(string userId);
        
        // User Management
        Task<User?> GetUserByDiscordIdAsync(string discordId);
        Task<User?> GetUserByIdAsync(string userId);
        Task<List<User>> GetAllUsersAsync();
        Task<bool> UpdateUserRolesAsync(string userId, UpdateUserRolesDto dto);
        Task<bool> UpdateUserProfileAsync(string userId, UpdateUserProfileDto dto);
        
        // Character Selection
        Task<LoginResponseDto> SelectCharacterAsync(string userId, string characterId);
        
        // Role Validation
        Task<bool> ValidateUserRoleAsync(string userId, string requiredRole);
        Task<List<string>> GetUserPermissionsAsync(string userId);
    }
}
