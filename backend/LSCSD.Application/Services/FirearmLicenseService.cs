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
        private readonly IRepository<User> _userRepository;

        public FirearmLicenseService(
            IRepository<FirearmLicense> licenseRepository,
            IRepository<User> userRepository)
        {
            _licenseRepository = licenseRepository;
            _userRepository = userRepository;
        }

        public async Task<FirearmLicense> CreateApplicationAsync(CreateFirearmLicenseDto dto)
        {
            // Validaciones
            if (string.IsNullOrWhiteSpace(dto.UserId) || string.IsNullOrWhiteSpace(dto.CharacterId))
            {
                throw new ArgumentException("UserId y CharacterId son requeridos");
            }

            if (dto.PersonalReferences == null || dto.PersonalReferences.Count < 2)
            {
                throw new ArgumentException("Se requieren al menos 2 referencias personales");
            }

            // Validar URLs (básico)
            if (!IsValidUrl(dto.PassportPhotoUrl) || !IsValidUrl(dto.PaymentProofUrl) ||
                !IsValidUrl(dto.StatsScreenshotUrl) || !IsValidUrl(dto.SanctionsScreenshotUrl))
            {
                throw new ArgumentException("Todas las URLs deben ser válidas");
            }

            var application = new FirearmLicense
            {
                UserId = dto.UserId,
                Username = dto.Username,
                DiscordId = string.Empty, // Se poblará cuando se consulte
                CharacterId = dto.CharacterId,
                CharacterName = dto.CharacterName,
                LicenseType = dto.LicenseType,
                
                // IC Fields
                Reason = dto.Reason,
                CurrentOccupation = dto.CurrentOccupation,
                PersonalReferences = dto.PersonalReferences.Select(r => new PersonalReference
                {
                    Name = r.Name,
                    Phone = r.Phone
                }).ToList(),
                PassportPhotoUrl = dto.PassportPhotoUrl,
                PaymentProofUrl = dto.PaymentProofUrl,
                
                // OOC Fields
                StatsScreenshotUrl = dto.StatsScreenshotUrl,
                SanctionsScreenshotUrl = dto.SanctionsScreenshotUrl,
                HasIllegalFactionLinks = dto.HasIllegalFactionLinks,
                
                // Metadata
                Status = "pending",
                ApplicationNumber = GenerateApplicationNumber(),
                Communications = "[]",
                CreatedAt = DateTime.UtcNow
            };

            await _licenseRepository.CreateAsync(application);
            return application;
        }

        private bool IsValidUrl(string url)
        {
            return Uri.TryCreate(url, UriKind.Absolute, out var uriResult) 
                && (uriResult.Scheme == Uri.UriSchemeHttp || uriResult.Scheme == Uri.UriSchemeHttps);
        }

        public async Task<FirearmLicense?> GetApplicationByIdAsync(string id)
        {
            var application = await _licenseRepository.GetByIdAsync(id);
            if (application != null)
            {
                await EnrichWithUserDiscordIdAsync(application);
            }
            return application;
        }

        public async Task<List<FirearmLicense>> GetAllApplicationsAsync()
        {
            var applications = await _licenseRepository.GetAllAsync();
            var list = applications.ToList();
            await EnrichAllWithUserDiscordIdAsync(list);
            return list;
        }

        public async Task<List<FirearmLicense>> GetApplicationsByTypeAsync(string licenseType)
        {
            var allApplications = await _licenseRepository.GetAllAsync();
            var list = allApplications.Where(a => a.LicenseType.Equals(licenseType, StringComparison.OrdinalIgnoreCase)).ToList();
            await EnrichAllWithUserDiscordIdAsync(list);
            return list;
        }

        public async Task<List<FirearmLicense>> GetApplicationsByStatusAsync(string status)
        {
            var allApplications = await _licenseRepository.GetAllAsync();
            var list = allApplications.Where(a => a.Status.Equals(status, StringComparison.OrdinalIgnoreCase)).ToList();
            await EnrichAllWithUserDiscordIdAsync(list);
            return list;
        }

        public async Task<List<FirearmLicense>> GetApplicationsByCharacterIdAsync(string characterId)
        {
            var allApplications = await _licenseRepository.GetAllAsync();
            var list = allApplications.Where(a => a.CharacterId == characterId).ToList();
            await EnrichAllWithUserDiscordIdAsync(list);
            return list;
        }

        private async Task EnrichWithUserDiscordIdAsync(FirearmLicense application)
        {
            if (!string.IsNullOrEmpty(application.UserId))
            {
                var user = await _userRepository.GetByIdAsync(application.UserId);
                if (user != null)
                {
                    application.DiscordId = user.DiscordId;
                }
            }
        }

        private async Task EnrichAllWithUserDiscordIdAsync(List<FirearmLicense> applications)
        {
            foreach (var app in applications)
            {
                await EnrichWithUserDiscordIdAsync(app);
            }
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

        public async Task<FirearmLicense?> AddCommunicationAsync(string id, string message, string messageType, string sender)
        {
            var dto = new AddCommunicationDto
            {
                Message = message,
                MessageType = messageType,
                Sender = sender
            };
            return await AddCommunicationAsync(id, dto);
        }

        public async Task<FirearmLicense?> GetActiveApplicationByDiscordIdAsync(string discordId)
        {
            // 1. Buscar el usuario por Discord ID
            var allUsers = await _userRepository.GetAllAsync();
            var user = allUsers.FirstOrDefault(u => u.DiscordId == discordId);
            
            if (user == null)
            {
                return null; // No existe usuario con ese Discord ID
            }
            
            // 2. Buscar solicitudes activas del usuario
            var allApplications = await _licenseRepository.GetAllAsync();
            
            // Estados que permiten comunicación del usuario
            var communicableStatuses = new[] { "correction", "claimed", "pending", "rectified", "approved" };
            
            var userApplications = allApplications
                .Where(a => a.UserId == user.Id && communicableStatuses.Contains(a.Status.ToLower()))
                .ToList();

            if (!userApplications.Any())
            {
                return null;
            }

            // 3. Priorizar solicitudes en "correction" (que esperan respuesta del usuario)
            var correctionApplication = userApplications
                .FirstOrDefault(a => a.Status.ToLower() == "correction");

            if (correctionApplication != null)
            {
                await EnrichWithUserDiscordIdAsync(correctionApplication);
                return correctionApplication;
            }

            // 4. Si no hay en "correction", buscar la más reciente actualizada
            var activeApplication = userApplications
                .OrderByDescending(a => a.UpdatedAt ?? a.SubmissionDate)
                .FirstOrDefault();

            if (activeApplication != null)
            {
                await EnrichWithUserDiscordIdAsync(activeApplication);
            }

            return activeApplication;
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
