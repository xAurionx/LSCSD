using LSCSD.Application.DTOs;
using LSCSD.Application.Interfaces;
using LSCSD.Domain.Entities;
using LSCSD.Domain.Interfaces;

namespace LSCSD.Application.Services
{
    public class ReportService : IReportService
    {
        private readonly IRepository<Report> _repository;

        public ReportService(IRepository<Report> repository)
        {
            _repository = repository;
        }

        public async Task<Report> CreateReportAsync(CreateReportDto dto)
        {
            var reportNumber = GenerateReportNumber();
            var report = new Report
            {
                ReportType = dto.ReportType,
                ReporterName = dto.ReporterName,
                ReporterPhone = dto.ReporterPhone,
                ReporterEmail = dto.ReporterEmail,
                IncidentDate = dto.IncidentDate,
                IncidentTime = dto.IncidentTime,
                Location = dto.Location,
                Description = dto.Description,
                WitnessName = dto.WitnessName,
                WitnessContact = dto.WitnessContact,
                ReportNumber = reportNumber,
                Status = "Pendiente"
            };

            return await _repository.CreateAsync(report);
        }

        public async Task<Report?> GetReportByIdAsync(string id)
        {
            return await _repository.GetByIdAsync(id);
        }

        public async Task<IEnumerable<Report>> GetAllReportsAsync()
        {
            return await _repository.GetAllAsync();
        }

        public async Task<IEnumerable<Report>> GetReportsByTypeAsync(string type)
        {
            return await _repository.FindAsync(r => r.ReportType == type);
        }

        private string GenerateReportNumber()
        {
            return $"RPT-{DateTime.UtcNow:yyyyMMdd}-{Guid.NewGuid().ToString()[..8].ToUpper()}";
        }
    }

    public class LostWeaponService : ILostWeaponService
    {
        private readonly IRepository<LostWeapon> _repository;

        public LostWeaponService(IRepository<LostWeapon> repository)
        {
            _repository = repository;
        }

        public async Task<LostWeapon> CreateLostWeaponAsync(CreateLostWeaponDto dto)
        {
            var caseNumber = GenerateCaseNumber();
            var lostWeapon = new LostWeapon
            {
                OwnerName = dto.OwnerName,
                DiscordId = dto.DiscordId,
                OwnerPhone = dto.OwnerPhone,
                OwnerEmail = dto.OwnerEmail,
                LicenseNumber = dto.LicenseNumber,
                WeaponType = dto.WeaponType,
                WeaponMake = dto.WeaponMake,
                WeaponModel = dto.WeaponModel,
                SerialNumber = dto.SerialNumber,
                Caliber = dto.Caliber,
                LossDate = dto.LossDate,
                LossLocation = dto.LossLocation,
                Circumstances = dto.Circumstances,
                PoliceReportNumber = dto.PoliceReportNumber,
                CaseNumber = caseNumber,
                Status = "Reportada"
            };

            return await _repository.CreateAsync(lostWeapon);
        }

        public async Task<LostWeapon?> GetLostWeaponByIdAsync(string id)
        {
            return await _repository.GetByIdAsync(id);
        }

        public async Task<IEnumerable<LostWeapon>> GetAllLostWeaponsAsync()
        {
            return await _repository.GetAllAsync();
        }

        public async Task<IEnumerable<LostWeapon>> SearchBySerialNumberAsync(string serialNumber)
        {
            return await _repository.FindAsync(w => w.SerialNumber.Contains(serialNumber));
        }

        public async Task<LostWeapon?> UpdateStatusAsync(string id, UpdateLostWeaponStatusDto dto)
        {
            var lostWeapon = await _repository.GetByIdAsync(id);
            if (lostWeapon == null) return null;

            lostWeapon.Status = dto.Status;
            lostWeapon.ReviewedBy = dto.ReviewedBy;
            lostWeapon.ReviewDate = DateTime.UtcNow;

            await _repository.UpdateAsync(id, lostWeapon);
            return lostWeapon;
        }

        public async Task<LostWeapon?> AddCommunicationAsync(string id, AddLostWeaponCommunicationDto dto)
        {
            var lostWeapon = await _repository.GetByIdAsync(id);
            if (lostWeapon == null) return null;

            var communications = System.Text.Json.JsonSerializer.Deserialize<List<object>>(lostWeapon.Communications) ?? new List<object>();
            var newCommunication = new
            {
                message = dto.Message,
                timestamp = DateTime.UtcNow,
                messageType = dto.MessageType,
                sender = dto.Sender
            };
            communications.Add(newCommunication);
            lostWeapon.Communications = System.Text.Json.JsonSerializer.Serialize(communications);

            await _repository.UpdateAsync(id, lostWeapon);
            return lostWeapon;
        }

        private string GenerateCaseNumber()
        {
            return $"LW-{DateTime.UtcNow:yyyyMMdd}-{Guid.NewGuid().ToString()[..8].ToUpper()}";
        }
    }

    public class ContactMessageService : IContactMessageService
    {
        private readonly IRepository<ContactMessage> _repository;

        public ContactMessageService(IRepository<ContactMessage> repository)
        {
            _repository = repository;
        }

        public async Task<ContactMessage> CreateMessageAsync(CreateContactMessageDto dto)
        {
            var message = new ContactMessage
            {
                Name = dto.Name,
                Email = dto.Email,
                Phone = dto.Phone,
                Subject = dto.Subject,
                Message = dto.Message,
                MessageType = dto.MessageType,
                Status = "Nuevo"
            };

            return await _repository.CreateAsync(message);
        }

        public async Task<IEnumerable<ContactMessage>> GetAllMessagesAsync()
        {
            return await _repository.GetAllAsync();
        }
    }

    public class NewsArticleService : INewsArticleService
    {
        private readonly IRepository<NewsArticle> _repository;

        public NewsArticleService(IRepository<NewsArticle> repository)
        {
            _repository = repository;
        }

        public async Task<NewsArticle> CreateArticleAsync(CreateNewsArticleDto dto)
        {
            var article = new NewsArticle
            {
                Title = dto.Title,
                Subtitle = dto.Subtitle,
                Content = dto.Content,
                Summary = dto.Summary,
                ImageUrl = dto.ImageUrl,
                Category = dto.Category,
                Author = dto.Author,
                PublishDate = dto.PublishDate,
                Featured = dto.Featured,
                Tags = dto.Tags,
                Status = "Publicado"
            };

            return await _repository.CreateAsync(article);
        }

        public async Task<NewsArticle?> GetArticleByIdAsync(string id)
        {
            return await _repository.GetByIdAsync(id);
        }

        public async Task<IEnumerable<NewsArticle>> GetPublishedArticlesAsync()
        {
            return await _repository.FindAsync(a => a.Status == "Publicado");
        }

        public async Task<IEnumerable<NewsArticle>> GetFeaturedArticlesAsync()
        {
            return await _repository.FindAsync(a => a.Featured && a.Status == "Publicado");
        }
    }

    public class CharacterService : ICharacterService
    {
        private readonly IRepository<Character> _repository;
        private readonly IRepository<User> _userRepository;

        public CharacterService(IRepository<Character> repository, IRepository<User> userRepository)
        {
            _repository = repository;
            _userRepository = userRepository;
        }

        public async Task<Character> CreateCharacterAsync(CreateCharacterDto dto, string userId, string discordId)
        {
            var character = new Character
            {
                CharacterName = dto.FirstName,
                CharacterLastName = dto.LastName,
                DateOfBirth = dto.DateOfBirth,
                Address = dto.Address,
                PhoneNumber = dto.Phone,
                Occupation = dto.Occupation,
                Gender = dto.Gender ?? "No especificado",
                Backstory = dto.Backstory,
                PlayerName = userId,
                DiscordId = discordId,
                Status = "Activo",
                Licenses = new List<string>(),
                ApplicationRoles = new List<string> { "Citizen" } // Initialize with Citizen role
            };

            var createdCharacter = await _repository.CreateAsync(character);

            // Agregar el personaje al usuario
            var user = await _userRepository.GetByIdAsync(userId);
            if (user != null)
            {
                user.Characters ??= new List<string>();
                user.Characters.Add(createdCharacter.Id!);
                await _userRepository.UpdateAsync(userId, user);
            }

            return createdCharacter;
        }

        public async Task<Character?> GetCharacterByIdAsync(string id)
        {
            return await _repository.GetByIdAsync(id);
        }

        public async Task<IEnumerable<Character>> GetCharactersByUserIdAsync(string userId)
        {
            return await _repository.FindAsync(c => c.PlayerName == userId);
        }

        public async Task<IEnumerable<Character>> GetAllCharactersAsync()
        {
            return await _repository.GetAllAsync();
        }
    }
}
