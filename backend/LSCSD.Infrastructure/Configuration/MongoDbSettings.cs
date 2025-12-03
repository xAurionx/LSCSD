namespace LSCSD.Infrastructure.Configuration
{
    public class MongoDbSettings
    {
        public string ConnectionString { get; set; } = string.Empty;
        public string DatabaseName { get; set; } = string.Empty;
        
        public string ReportsCollection { get; set; } = "Reports";
        public string LostWeaponsCollection { get; set; } = "LostWeapons";
        public string FirearmLicensesCollection { get; set; } = "FirearmLicenses";
        public string ContactMessagesCollection { get; set; } = "ContactMessages";
        public string NewsArticlesCollection { get; set; } = "NewsArticles";
        public string CharactersCollection { get; set; } = "Characters";
        public string UsersCollection { get; set; } = "Users";
    }
}
