using LSCSD.Domain.Entities;
using LSCSD.Infrastructure.Configuration;
using LSCSD.Infrastructure.Data;

namespace LSCSD.Infrastructure.Repositories
{
    public class ReportRepository : MongoRepository<Report>
    {
        public ReportRepository(MongoDbContext context, MongoDbSettings settings) 
            : base(context, settings.ReportsCollection) { }
    }

    public class LostWeaponRepository : MongoRepository<LostWeapon>
    {
        public LostWeaponRepository(MongoDbContext context, MongoDbSettings settings)
            : base(context, settings.LostWeaponsCollection) { }
    }

    public class FirearmLicenseRepository : MongoRepository<FirearmLicense>
    {
        public FirearmLicenseRepository(MongoDbContext context, MongoDbSettings settings)
            : base(context, settings.FirearmLicensesCollection) { }
    }

    public class ContactMessageRepository : MongoRepository<ContactMessage>
    {
        public ContactMessageRepository(MongoDbContext context, MongoDbSettings settings)
            : base(context, settings.ContactMessagesCollection) { }
    }

    public class NewsArticleRepository : MongoRepository<NewsArticle>
    {
        public NewsArticleRepository(MongoDbContext context, MongoDbSettings settings)
            : base(context, settings.NewsArticlesCollection) { }
    }

    public class CharacterRepository : MongoRepository<Character>
    {
        public CharacterRepository(MongoDbContext context, MongoDbSettings settings)
            : base(context, settings.CharactersCollection) { }
    }

    public class UserRepository : MongoRepository<User>
    {
        public UserRepository(MongoDbContext context, MongoDbSettings settings)
            : base(context, settings.UsersCollection) { }
    }
}
