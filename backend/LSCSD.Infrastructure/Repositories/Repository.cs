using LSCSD.Domain.Entities;
using LSCSD.Infrastructure.Data;

namespace LSCSD.Infrastructure.Repositories
{
    public class Repository<T> : MongoRepository<T> where T : BaseEntity
    {
        public Repository(MongoDbContext context) 
            : base(context, GetCollectionName())
        {
        }

        private static string GetCollectionName()
        {
            var type = typeof(T);
            
            // Map entity types to collection names
            if (type == typeof(DynamicForm))
                return "DynamicForms";
            
            if (type == typeof(FormSubmission))
                return "FormSubmissions";
            
            if (type == typeof(Report))
                return "Reports";
            
            if (type == typeof(LostWeapon))
                return "LostWeapons";
            
            if (type == typeof(ContactMessage))
                return "ContactMessages";
            
            if (type == typeof(NewsArticle))
                return "NewsArticles";
            
            if (type == typeof(User))
                return "Users";
            
            if (type == typeof(FirearmLicense))
                return "FirearmLicenses";
            
            if (type == typeof(Character))
                return "Characters";
            
            // Default: use type name + 's'
            return type.Name + "s";
        }
    }
}
