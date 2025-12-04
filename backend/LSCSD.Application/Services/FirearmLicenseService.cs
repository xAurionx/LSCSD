using LSCSD.Application.DTOs;
using LSCSD.Application.Interfaces;
using LSCSD.Domain.Entities;
using LSCSD.Domain.Interfaces;
using System.Text.Json;

namespace LSCSD.Application.Services
{
    public class FirearmLicenseService : IFirearmLicenseService
    {
        private readonly IRepository<FirearmLicense> _licenseRepository;

        public FirearmLicenseService(IRepository<FirearmLicense> licenseRepository)
        {
            _licenseRepository = licenseRepository;
        }

        public async Task<FirearmLicense> CreateApplicationAsync(CreateFirearmLicenseDto dto)
        {
            var application = new FirearmLicense
            {
                FullName = dto.FullName,
                DiscordId = dto.DiscordId,
                DateOfBirth = dto.DateOfBirth,
                PhoneNumber = dto.PhoneNumber,
                Email = dto.Email,
                Address = dto.Address,
                Nationality = dto.Nationality,
                IdNumber = dto.IdNumber,
                IdExpiration = dto.IdExpiration,
                BadgeNumber = dto.BadgeNumber,
                LicenseType = dto.LicenseType,
                CriminalRecord = dto.CriminalRecord,
                MentalHealth = dto.MentalHealth,
                SubstanceAbuse = dto.SubstanceAbuse,
                DomesticViolence = dto.DomesticViolence,
                Reason = dto.Reason,
                Training = dto.Training,
                Firearms = dto.Firearms,
                References = dto.References,
                Department = dto.Department,
                Rank = dto.Rank,
                YearsOfService = dto.YearsOfService,
                Supervisor = dto.Supervisor,
                Status = "pending",
                ApplicationNumber = GenerateApplicationNumber(),
                Communications = "[]"
            };

            await _licenseRepository.CreateAsync(application);
            return application;
        }

        public async Task<FirearmLicense?> GetApplicationByIdAsync(string id)
        {
            return await _licenseRepository.GetByIdAsync(id);
        }

        public async Task<List<FirearmLicense>> GetAllApplicationsAsync()
        {
            var applications = await _licenseRepository.GetAllAsync();
            return applications.ToList();
        }

        public async Task<List<FirearmLicense>> GetApplicationsByTypeAsync(string licenseType)
        {
            var allApplications = await _licenseRepository.GetAllAsync();
            return allApplications.Where(a => a.LicenseType.Equals(licenseType, StringComparison.OrdinalIgnoreCase)).ToList();
        }

        public async Task<List<FirearmLicense>> GetApplicationsByStatusAsync(string status)
        {
            var allApplications = await _licenseRepository.GetAllAsync();
            return allApplications.Where(a => a.Status.Equals(status, StringComparison.OrdinalIgnoreCase)).ToList();
        }

        public async Task<List<FirearmLicense>> GetApplicationsByCharacterIdAsync(string characterId)
        {
            var allApplications = await _licenseRepository.GetAllAsync();
            return allApplications.Where(a => a.DiscordId == characterId).ToList();
        }

        public async Task<FirearmLicense?> UpdateApplicationStatusAsync(string id, UpdateFirearmLicenseStatusDto dto)
        {
            var application = await _licenseRepository.GetByIdAsync(id);
            if (application == null)
                return null;

            application.Status = dto.Status;
            application.ReviewedBy = dto.ReviewedBy;
            application.ReviewDate = DateTime.UtcNow;
            application.RejectionReason = dto.RejectionReason;

            // Si se aprueba, generar número de licencia y fecha de expiración
            if (dto.Status.Equals("approved", StringComparison.OrdinalIgnoreCase))
            {
                application.LicenseNumber = GenerateLicenseNumber(application.LicenseType);
                application.ExpirationDate = DateTime.UtcNow.AddYears(2);
            }

            await _licenseRepository.UpdateAsync(id, application);
            return application;
        }

        public async Task<FirearmLicense?> AddCommunicationAsync(string id, AddCommunicationDto dto)
        {
            var application = await _licenseRepository.GetByIdAsync(id);
            if (application == null)
                return null;

            var communications = new List<object>();
            
            // Parsear comunicaciones existentes
            if (!string.IsNullOrEmpty(application.Communications) && application.Communications != "[]")
            {
                try
                {
                    communications = JsonSerializer.Deserialize<List<object>>(application.Communications) ?? new List<object>();
                }
                catch
                {
                    communications = new List<object>();
                }
            }

            // Agregar nueva comunicación
            var newCommunication = new
            {
                id = DateTime.UtcNow.Ticks,
                text = dto.Message,
                timestamp = DateTime.UtcNow.ToString("yyyy-MM-dd HH:mm:ss"),
                type = dto.MessageType,
                sender = dto.Sender,
                sentViaDiscord = true
            };

            communications.Add(newCommunication);
            application.Communications = JsonSerializer.Serialize(communications);

            await _licenseRepository.UpdateAsync(id, application);
            return application;
        }

        public async Task<bool> DeleteApplicationAsync(string id)
        {
            await _licenseRepository.DeleteAsync(id);
            return true;
        }

        private string GenerateApplicationNumber()
        {
            var timestamp = DateTime.UtcNow.ToString("yyyyMMdd");
            var random = new Random().Next(1000, 9999);
            return $"FL-{timestamp}-{random}";
        }

        private string GenerateLicenseNumber(string licenseType)
        {
            var prefix = licenseType.ToUpper().Replace(" ", "");
            var timestamp = DateTime.UtcNow.ToString("yyyyMMdd");
            var random = new Random().Next(10000, 99999);
            return $"{prefix}-{timestamp}-{random}";
        }
    }
}
