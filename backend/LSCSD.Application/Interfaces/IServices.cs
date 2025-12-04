using LSCSD.Domain.Entities;
using LSCSD.Application.DTOs;

namespace LSCSD.Application.Interfaces
{
    public interface IReportService
    {
        Task<Report> CreateReportAsync(CreateReportDto dto);
        Task<Report?> GetReportByIdAsync(string id);
        Task<IEnumerable<Report>> GetAllReportsAsync();
        Task<IEnumerable<Report>> GetReportsByTypeAsync(string type);
    }

    public interface ILostWeaponService
    {
        Task<LostWeapon> CreateLostWeaponAsync(CreateLostWeaponDto dto);
        Task<LostWeapon?> GetLostWeaponByIdAsync(string id);
        Task<IEnumerable<LostWeapon>> GetAllLostWeaponsAsync();
        Task<IEnumerable<LostWeapon>> SearchBySerialNumberAsync(string serialNumber);
        Task<LostWeapon?> UpdateStatusAsync(string id, UpdateLostWeaponStatusDto dto);
        Task<LostWeapon?> AddCommunicationAsync(string id, AddLostWeaponCommunicationDto dto);
    }

    public interface IContactMessageService
    {
        Task<ContactMessage> CreateMessageAsync(CreateContactMessageDto dto);
        Task<IEnumerable<ContactMessage>> GetAllMessagesAsync();
    }

    public interface INewsArticleService
    {
        Task<NewsArticle> CreateArticleAsync(CreateNewsArticleDto dto);
        Task<NewsArticle?> GetArticleByIdAsync(string id);
        Task<IEnumerable<NewsArticle>> GetPublishedArticlesAsync();
        Task<IEnumerable<NewsArticle>> GetFeaturedArticlesAsync();
    }

    public interface ICharacterService
    {
        Task<Character> CreateCharacterAsync(CreateCharacterDto dto, string userId, string discordId);
        Task<Character?> GetCharacterByIdAsync(string id);
        Task<IEnumerable<Character>> GetCharactersByUserIdAsync(string userId);
        Task<IEnumerable<Character>> GetAllCharactersAsync();
    }
}
