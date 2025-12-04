using LSCSD.Domain.Entities;
using LSCSD.Application.DTOs;

namespace LSCSD.Application.Interfaces
{
    public interface IFirearmLicenseService
    {
        Task<FirearmLicense> CreateApplicationAsync(CreateFirearmLicenseDto dto);
        Task<FirearmLicense?> GetApplicationByIdAsync(string id);
        Task<List<FirearmLicense>> GetAllApplicationsAsync();
        Task<List<FirearmLicense>> GetApplicationsByTypeAsync(string licenseType);
        Task<List<FirearmLicense>> GetApplicationsByStatusAsync(string status);
        Task<List<FirearmLicense>> GetApplicationsByCharacterIdAsync(string characterId);
        Task<FirearmLicense?> UpdateApplicationStatusAsync(string id, UpdateFirearmLicenseStatusDto dto);
        Task<FirearmLicense?> AddCommunicationAsync(string id, AddCommunicationDto dto);
        Task<bool> DeleteApplicationAsync(string id);
    }
}
