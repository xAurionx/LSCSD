using MongoDB.Driver;
using Microsoft.Extensions.Configuration;

namespace LSCSD.DataSeeder
{
    public class CleanFirearmLicenses
    {
        public static async Task Run(string[] args)
        {
            Console.WriteLine("=== Limpiador de Licencias de Armas ===\n");

            // Leer configuración
            var configuration = new ConfigurationBuilder()
                .SetBasePath(Directory.GetCurrentDirectory())
                .AddJsonFile("appsettings.json")
                .Build();

            var connectionString = configuration.GetConnectionString("MongoDB");
            var databaseName = configuration["MongoDbSettings:DatabaseName"];

            if (string.IsNullOrEmpty(connectionString) || string.IsNullOrEmpty(databaseName))
            {
                Console.WriteLine("Error: No se encontró la configuración de MongoDB");
                return;
            }

            var client = new MongoClient(connectionString);
            var database = client.GetDatabase(databaseName);
            var collection = database.GetCollection<MongoDB.Bson.BsonDocument>("firearmLicenses");

            Console.WriteLine($"Conectado a: {databaseName}");
            
            // Contar documentos actuales
            var currentCount = await collection.CountDocumentsAsync(FilterDefinition<MongoDB.Bson.BsonDocument>.Empty);
            Console.WriteLine($"Documentos actuales en firearmLicenses: {currentCount}\n");

            if (currentCount == 0)
            {
                Console.WriteLine("No hay documentos para limpiar.");
                return;
            }

            Console.WriteLine("OPCIONES:");
            Console.WriteLine("1. Eliminar TODOS los documentos (recomendado si son datos de prueba)");
            Console.WriteLine("2. Eliminar solo documentos con esquema antiguo (tienen campo 'fullName')");
            Console.WriteLine("3. Cancelar");
            Console.Write("\nSelecciona una opción (1-3): ");

            var option = Console.ReadLine();

            switch (option)
            {
                case "1":
                    // Eliminar todos
                    var deleteAllResult = await collection.DeleteManyAsync(FilterDefinition<MongoDB.Bson.BsonDocument>.Empty);
                    Console.WriteLine($"\n✓ Se eliminaron {deleteAllResult.DeletedCount} documentos");
                    break;

                case "2":
                    // Eliminar solo documentos con fullName (esquema antiguo)
                    var filter = Builders<MongoDB.Bson.BsonDocument>.Filter.Exists("fullName");
                    var oldDocsCount = await collection.CountDocumentsAsync(filter);
                    Console.WriteLine($"\nDocumentos con esquema antiguo encontrados: {oldDocsCount}");
                    
                    if (oldDocsCount > 0)
                    {
                        var deleteOldResult = await collection.DeleteManyAsync(filter);
                        Console.WriteLine($"✓ Se eliminaron {deleteOldResult.DeletedCount} documentos antiguos");
                    }
                    else
                    {
                        Console.WriteLine("No se encontraron documentos con el esquema antiguo.");
                    }
                    break;

                case "3":
                    Console.WriteLine("\nOperación cancelada.");
                    return;

                default:
                    Console.WriteLine("\nOpción no válida.");
                    return;
            }

            // Verificar resultado
            var finalCount = await collection.CountDocumentsAsync(FilterDefinition<MongoDB.Bson.BsonDocument>.Empty);
            Console.WriteLine($"\nDocumentos restantes en firearmLicenses: {finalCount}");
            Console.WriteLine("\n✓ Limpieza completada exitosamente!");
        }
    }
}
