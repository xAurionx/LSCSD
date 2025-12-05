namespace LSCSD.DataSeeder;

class Program
{
    static async Task Main(string[] args)
    {
        await CleanFirearmLicenses.Run(args);
    }
}
