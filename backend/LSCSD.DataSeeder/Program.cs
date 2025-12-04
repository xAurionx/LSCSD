using LSCSD.Domain.Entities;
using LSCSD.Infrastructure.Data;
using MongoDB.Driver;
using DotNetEnv;

namespace LSCSD.DataSeeder;

class Program
{
    static async Task Main(string[] args)
    {
        Console.WriteLine(" Iniciando precarga de datos para LSCSD...\n");

        // Cargar variables de entorno
        var envPath = Path.Combine(Directory.GetCurrentDirectory(), "..", ".env");
        if (File.Exists(envPath))
        {
            Env.Load(envPath);
            Console.WriteLine(" Variables de entorno cargadas\n");
        }

        var connectionString = Environment.GetEnvironmentVariable("MONGODB_CONNECTION_STRING");
        var databaseName = Environment.GetEnvironmentVariable("MONGODB_DATABASE_NAME");

        if (string.IsNullOrEmpty(connectionString) || string.IsNullOrEmpty(databaseName))
        {
            Console.WriteLine(" Error: Variables de entorno no configuradas");
            return;
        }

        var client = new MongoClient(connectionString);
        var database = client.GetDatabase(databaseName);

        // Limpiar colecciones existentes
        Console.WriteLine(" Limpiando colecciones existentes...");
        await database.DropCollectionAsync("Users");
        await database.DropCollectionAsync("Characters");
        await database.DropCollectionAsync("Reports");
        await database.DropCollectionAsync("LostWeapons");
        await database.DropCollectionAsync("ContactMessages");
        await database.DropCollectionAsync("NewsArticles");
        await database.DropCollectionAsync("FirearmLicenses");
        await database.DropCollectionAsync("DynamicForms");
        await database.DropCollectionAsync("FormSubmissions");
        Console.WriteLine(" Colecciones limpiadas\n");

        // Obtener colecciones
        var usersCollection = database.GetCollection<User>("Users");
        var charactersCollection = database.GetCollection<Character>("Characters");
        var reportsCollection = database.GetCollection<Report>("Reports");
        var lostWeaponsCollection = database.GetCollection<LostWeapon>("LostWeapons");
        var contactMessagesCollection = database.GetCollection<ContactMessage>("ContactMessages");
        var newsArticlesCollection = database.GetCollection<NewsArticle>("NewsArticles");
        var firearmLicensesCollection = database.GetCollection<FirearmLicense>("FirearmLicenses");
        var dynamicFormsCollection = database.GetCollection<DynamicForm>("DynamicForms");

        // ==================== USUARIOS ====================
        Console.WriteLine(" Creando usuarios...");
        var users = new List<User>
        {
            new User
            {
                DiscordId = "123456789012345678",
                DiscordUsername = "JohnDoe",
                DiscordDiscriminator = "0001",
                DiscordAvatar = "avatar_hash_1",
                DiscordEmail = "john.doe@example.com",
                AccessToken = "mock_access_token_1",
                RefreshToken = "mock_refresh_token_1",
                TokenExpiry = DateTime.UtcNow.AddDays(7),
                DiscordRoles = new List<string> { "role_officer_id", "role_citizen_id" },
                CreatedAt = DateTime.UtcNow.AddMonths(-6),
                UpdatedAt = DateTime.UtcNow
            },
            new User
            {
                DiscordId = "234567890123456789",
                DiscordUsername = "JaneSmith",
                DiscordDiscriminator = "0002",
                DiscordAvatar = "avatar_hash_2",
                DiscordEmail = "jane.smith@example.com",
                AccessToken = "mock_access_token_2",
                RefreshToken = "mock_refresh_token_2",
                TokenExpiry = DateTime.UtcNow.AddDays(7),
                DiscordRoles = new List<string> { "role_sergeant_id", "role_officer_id" },
                CreatedAt = DateTime.UtcNow.AddMonths(-8),
                UpdatedAt = DateTime.UtcNow
            },
            new User
            {
                DiscordId = "345678901234567890",
                DiscordUsername = "MikeJohnson",
                DiscordDiscriminator = "0003",
                DiscordAvatar = "avatar_hash_3",
                DiscordEmail = "mike.johnson@example.com",
                AccessToken = "mock_access_token_3",
                RefreshToken = "mock_refresh_token_3",
                TokenExpiry = DateTime.UtcNow.AddDays(7),
                DiscordRoles = new List<string> { "role_citizen_id" },
                CreatedAt = DateTime.UtcNow.AddMonths(-3),
                UpdatedAt = DateTime.UtcNow
            }
        };
        await usersCollection.InsertManyAsync(users);
        Console.WriteLine($" {users.Count} usuarios creados\n");

        // ==================== PERSONAJES ====================
        Console.WriteLine(" Creando personajes...");
        var characters = new List<Character>
        {
            new Character
            {
                CharacterName = "Marcus",
                CharacterLastName = "Reed",
                DateOfBirth = new DateTime(1985, 3, 15),
                Gender = "Masculino",
                PhoneNumber = "555-0101",
                Address = "1234 Grove Street, Los Santos",
                Occupation = "Mecánico",
                Backstory = "Dueño de un pequeño taller mecánico en Grove Street. Creció en la zona y conoce a todos los vecinos.",
                PlayerName = "JohnDoe",
                DiscordId = "123456789012345678",
                Status = "Activo",
                Licenses = new List<string> { "Conducir" },
                ApplicationRoles = new List<string> { "Citizen" },
                CreatedAt = DateTime.UtcNow.AddMonths(-6),
                UpdatedAt = DateTime.UtcNow
            },
            new Character
            {
                CharacterName = "Alex",
                CharacterLastName = "Morrison",
                DateOfBirth = new DateTime(1990, 7, 22),
                Gender = "Masculino",
                PhoneNumber = "555-0102",
                Address = "5678 Vinewood Blvd, Los Santos",
                Occupation = "Bartender",
                Backstory = "Trabaja en Yellow Jack Inn. Es amigable pero tiene un pasado turbio.",
                PlayerName = "JohnDoe",
                DiscordId = "123456789012345678",
                Status = "Activo",
                Licenses = new List<string> { "Conducir" },
                ApplicationRoles = new List<string> { "Citizen" },
                CreatedAt = DateTime.UtcNow.AddMonths(-4),
                UpdatedAt = DateTime.UtcNow
            },
            new Character
            {
                CharacterName = "Tony",
                CharacterLastName = "Martinez",
                DateOfBirth = new DateTime(1988, 11, 8),
                Gender = "Masculino",
                PhoneNumber = "555-0103",
                Address = "910 Del Perro Beach, Los Santos",
                Occupation = "Agente Inmobiliario",
                Backstory = "Especializado en propiedades de lujo. Siempre busca el próximo gran negocio.",
                PlayerName = "MikeJohnson",
                DiscordId = "345678901234567890",
                Status = "Activo",
                Licenses = new List<string> { "Conducir", "Armas" },
                ApplicationRoles = new List<string> { "Citizen" },
                CreatedAt = DateTime.UtcNow.AddMonths(-3),
                UpdatedAt = DateTime.UtcNow
            }
        };
        await charactersCollection.InsertManyAsync(characters);
        Console.WriteLine($" {characters.Count} personajes creados\n");

        // ==================== REPORTES ====================
        Console.WriteLine(" Creando reportes...");
        var reports = new List<Report>
        {
            new Report
            {
                ReportType = "Robo a Mano Armada",
                ReporterName = "Michael Thompson",
                ReporterPhone = "555-1001",
                ReporterEmail = "michael.t@email.com",
                IncidentDate = DateTime.UtcNow.AddDays(-5),
                IncidentTime = "22:30",
                Location = "24/7 Convenience Store, Grove Street",
                Description = "Robo a mano armada en tienda 24/7. Sospechoso huyó a pie con aproximadamente $500 y mercancía. Armado con pistola negra.",
                WitnessName = "Emily Carter",
                WitnessContact = "555-1010",
                Status = "En Investigación",
                ReportNumber = "LS-2024-001",
                AssignedOfficer = "Det. John Doe",
                CreatedAt = DateTime.UtcNow.AddDays(-5),
                UpdatedAt = DateTime.UtcNow.AddDays(-2)
            },
            new Report
            {
                ReportType = "Robo de Vehículo",
                ReporterName = "Jennifer Lee",
                ReporterPhone = "555-1002",
                ReporterEmail = "jlee@email.com",
                IncidentDate = DateTime.UtcNow.AddDays(-3),
                IncidentTime = "03:00",
                Location = "Estacionamiento en 1500 Mirror Park Blvd",
                Description = "Honda Civic azul robado del estacionamiento durante la noche. Placas ABC123.",
                WitnessName = null,
                WitnessContact = null,
                Status = "Abierto",
                ReportNumber = "LS-2024-002",
                AssignedOfficer = null,
                CreatedAt = DateTime.UtcNow.AddDays(-3),
                UpdatedAt = DateTime.UtcNow.AddDays(-3)
            },
            new Report
            {
                ReportType = "Agresión",
                ReporterName = "David Rodriguez",
                ReporterPhone = "555-1003",
                ReporterEmail = "drodriguez@email.com",
                IncidentDate = DateTime.UtcNow.AddDays(-7),
                IncidentTime = "01:15",
                Location = "Vanilla Unicorn, Strawberry",
                Description = "Altercado físico fuera del club. Víctima sufrió lesiones menores. Sospechoso identificado.",
                WitnessName = "Security Staff",
                WitnessContact = "555-CLUB",
                Status = "Cerrado",
                ReportNumber = "LS-2024-003",
                AssignedOfficer = "Off. Jane Smith",
                CreatedAt = DateTime.UtcNow.AddDays(-7),
                UpdatedAt = DateTime.UtcNow.AddDays(-1)
            }
        };
        await reportsCollection.InsertManyAsync(reports);
        Console.WriteLine($" {reports.Count} reportes creados\n");

        // ==================== ARMAS PERDIDAS ====================
        Console.WriteLine(" Creando registros de armas perdidas...");
        var lostWeapons = new List<LostWeapon>
        {
            new LostWeapon
            {
                OwnerName = "Marcus Reed",
                DiscordId = "marcus_reed#1234",
                OwnerPhone = "555-0101",
                OwnerEmail = "marcus.reed@email.com",
                LicenseNumber = "PF-20241101-5678",
                WeaponType = "Pistola",
                WeaponMake = "Glock",
                WeaponModel = "19",
                SerialNumber = "GLK123456789",
                Caliber = "9mm",
                LossDate = DateTime.UtcNow.AddDays(-10),
                LossLocation = "Área de Grove Street, posiblemente durante robo de auto",
                Circumstances = "El arma estaba guardada en la guantera del vehículo que fue robado.",
                PoliceReportNumber = "LS-2024-150",
                Status = "Reportada",
                CaseNumber = "LW-20241122-ABC123DE",
                ReviewedBy = "Admin",
                ReviewDate = DateTime.UtcNow.AddDays(-9),
                Communications = "[{\"message\":\"Su reporte ha sido recibido. Estamos investigando.\",\"timestamp\":\"" + DateTime.UtcNow.AddDays(-10).ToString("o") + "\",\"messageType\":\"custom\",\"sender\":\"admin\"},{\"message\":\"Pendiente de más información: ¿Tiene testigos del robo?\",\"timestamp\":\"" + DateTime.UtcNow.AddDays(-8).ToString("o") + "\",\"messageType\":\"pending-user\",\"sender\":\"admin\"}]",
                CreatedAt = DateTime.UtcNow.AddDays(-10),
                UpdatedAt = DateTime.UtcNow.AddDays(-8)
            },
            new LostWeapon
            {
                OwnerName = "Tony Martinez",
                DiscordId = "tony_martinez#5678",
                OwnerPhone = "555-0103",
                OwnerEmail = "tony.martinez@email.com",
                LicenseNumber = "FL-2022-3456",
                WeaponType = "Escopeta",
                WeaponMake = "Remington",
                WeaponModel = "870",
                SerialNumber = "REM987654321",
                Caliber = "12 gauge",
                LossDate = DateTime.UtcNow.AddDays(-15),
                LossLocation = "Robada de residencia en Del Perro Beach",
                Circumstances = "Entrada forzada a la residencia. Arma estaba en caja fuerte pero fue sustraída.",
                PoliceReportNumber = "LS-2024-140",
                Status = "Recuperada",
                CaseNumber = "LW-20241118-XYZ789FG",
                ReviewedBy = "Admin",
                ReviewDate = DateTime.UtcNow.AddDays(-5),
                Communications = "[{\"message\":\"Su reporte ha sido recibido.\",\"timestamp\":\"" + DateTime.UtcNow.AddDays(-15).ToString("o") + "\",\"messageType\":\"custom\",\"sender\":\"admin\"},{\"message\":\"Arma encontrada y recuperada. Puede recogerla en la estación.\",\"timestamp\":\"" + DateTime.UtcNow.AddDays(-5).ToString("o") + "\",\"messageType\":\"found\",\"sender\":\"admin\"}]",
                CreatedAt = DateTime.UtcNow.AddDays(-15),
                UpdatedAt = DateTime.UtcNow.AddDays(-5)
            }
        };
        await lostWeaponsCollection.InsertManyAsync(lostWeapons);
        Console.WriteLine($" {lostWeapons.Count} armas perdidas registradas\n");

        // ==================== MENSAJES DE CONTACTO ====================
        Console.WriteLine(" Creando mensajes de contacto...");
        var contactMessages = new List<ContactMessage>
        {
            new ContactMessage
            {
                Name = "Alice Johnson",
                Email = "alice.johnson@email.com",
                Phone = "555-2001",
                Subject = "Queja por Ruido",
                Message = "Ha habido ruido excesivo del apartamento vecino tarde en la noche. ¿Pueden investigar esto?",
                MessageType = "Queja",
                Status = "Nuevo",
                RespondedBy = null,
                ResponseDate = null,
                Response = null,
                CreatedAt = DateTime.UtcNow.AddHours(-48),
                UpdatedAt = DateTime.UtcNow.AddHours(-48)
            },
            new ContactMessage
            {
                Name = "Robert Davis",
                Email = "robert.davis@email.com",
                Phone = "555-2002",
                Subject = "Solicitud de Copia de Reporte",
                Message = "Necesito una copia del reporte policial del incidente #LS-2024-001 para el seguro.",
                MessageType = "Solicitud",
                Status = "Respondido",
                RespondedBy = "Off. Jane Smith",
                ResponseDate = DateTime.UtcNow.AddHours(-12),
                Response = "Su solicitud ha sido procesada. Puede recoger la copia en nuestra oficina.",
                CreatedAt = DateTime.UtcNow.AddHours(-36),
                UpdatedAt = DateTime.UtcNow.AddHours(-12)
            },
            new ContactMessage
            {
                Name = "Emma Martinez",
                Email = "emma.martinez@email.com",
                Phone = "555-2003",
                Subject = "Felicitación",
                Message = "Quiero felicitar al Oficial Smith por su profesionalismo durante una parada de tráfico la semana pasada. ¡Excelente servicio!",
                MessageType = "Felicitación",
                Status = "Respondido",
                RespondedBy = "Capt. Sarah Williams",
                ResponseDate = DateTime.UtcNow.AddHours(-18),
                Response = "Muchas gracias por su mensaje. Lo compartiremos con el Oficial Smith.",
                CreatedAt = DateTime.UtcNow.AddHours(-60),
                UpdatedAt = DateTime.UtcNow.AddHours(-18)
            }
        };
        await contactMessagesCollection.InsertManyAsync(contactMessages);
        Console.WriteLine($" {contactMessages.Count} mensajes de contacto creados\n");

        // ==================== NOTICIAS ====================
        Console.WriteLine(" Creando artículos de noticias...");
        var newsArticles = new List<NewsArticle>
        {
            new NewsArticle
            {
                Title = "LSCSD Anuncia Nueva Iniciativa de Policía Comunitaria",
                Subtitle = "Fortaleciendo lazos con la comunidad",
                Content = "El Departamento del Sheriff del Condado de Los Santos se complace en anunciar el lanzamiento de nuestra nueva Iniciativa de Policía Comunitaria. Este programa tiene como objetivo fortalecer la relación entre las fuerzas del orden y las comunidades a las que servimos.\n\nA partir del próximo mes, los oficiales serán asignados a vecindarios específicos para construir confianza y familiaridad con los residentes. Creemos que este enfoque conducirá a una mejor comunicación y una prevención del crimen más efectiva.\n\nEl Jefe Williams declaró: Nuestro objetivo es ser más que simples respondedores a incidentes. Queremos ser participantes activos en hacer que nuestras comunidades sean lugares más seguros y vibrantes para vivir.\n\nSe llevarán a cabo reuniones comunitarias mensualmente en varias ubicaciones del Condado de Los Santos. Las fechas y ubicaciones se anunciarán pronto.",
                Summary = "Nueva iniciativa para fortalecer la relación entre policía y comunidad",
                ImageUrl = "https://example.com/images/community-policing.jpg",
                Category = "Relaciones Comunitarias",
                Author = "Capt. Sarah Williams",
                PublishDate = DateTime.UtcNow.AddDays(-7),
                Status = "Publicado",
                Featured = true,
                Tags = new List<string> { "Comunidad", "Iniciativa", "Seguridad" },
                Views = 342,
                CreatedAt = DateTime.UtcNow.AddDays(-8),
                UpdatedAt = DateTime.UtcNow.AddDays(-7)
            },
            new NewsArticle
            {
                Title = "Operación Antidroga Resulta en Arrestos Importantes",
                Subtitle = "Desmantelada red de tráfico de drogas",
                Content = "En una operación coordinada de tres días, los detectives de LSCSD desmantelaron exitosamente una importante operación de tráfico de drogas en el sur de Los Santos.\n\nLa operación resultó en:\n- 15 arrestos\n- Incautación de más de 50 kilogramos de sustancias ilegales\n- Recuperación de $500,000 en efectivo\n- Confiscación de múltiples armas\n\nEl Detective Reed, quien dirigió la investigación, comentó: Este es un golpe significativo al crimen organizado en nuestra área. Hemos estado trabajando en este caso durante seis meses, y estoy orgulloso de la dedicación y profesionalismo del equipo.\n\nEl departamento agradece a la comunidad por su cooperación y las pistas que hicieron posible esta operación.",
                Summary = "Operación exitosa contra el tráfico de drogas en Los Santos",
                ImageUrl = "https://example.com/images/drug-bust.jpg",
                Category = "Aplicación de la Ley",
                Author = "Det. John Doe",
                PublishDate = DateTime.UtcNow.AddDays(-3),
                Status = "Publicado",
                Featured = true,
                Tags = new List<string> { "Drogas", "Arrestos", "Operación" },
                Views = 567,
                CreatedAt = DateTime.UtcNow.AddDays(-4),
                UpdatedAt = DateTime.UtcNow.AddDays(-3)
            },
            new NewsArticle
            {
                Title = "Consejos de Seguridad para la Temporada Navideña",
                Subtitle = "Mantenga a su familia segura estas fiestas",
                Content = "A medida que se acerca la temporada navideña, LSCSD quiere recordar a los residentes importantes consejos de seguridad para mantenerlos a usted y sus seres queridos seguros.\n\nSeguridad en el Hogar:\n- Cierre todas las puertas y ventanas al salir\n- No anuncie compras costosas en redes sociales\n- Use temporizadores para luces cuando esté fuera\n- No deje paquetes visibles en porches\n\nSeguridad de Compras:\n- Estacione en áreas bien iluminadas\n- Esté consciente de su entorno\n- No deje compras visibles en vehículos\n- Use tarjetas de crédito en lugar de llevar grandes cantidades de efectivo\n\nSeguridad en Fiestas:\n- Planee transporte si va a beber\n- No deje bebidas desatendidas\n- Cuide a sus amigos\n- Reporte comportamiento sospechoso\n\nLas fiestas deben ser un tiempo de alegría, no de tragedia, dijo el Detective Reed. Siguiendo estas precauciones simples, puede ayudar a asegurar una temporada segura y feliz para todos.",
                Summary = "Consejos importantes de seguridad para las fiestas navideñas",
                ImageUrl = "https://example.com/images/holiday-safety.jpg",
                Category = "Seguridad Pública",
                Author = "Det. John Doe",
                PublishDate = DateTime.UtcNow,
                Status = "Publicado",
                Featured = false,
                Tags = new List<string> { "Seguridad", "Prevención", "Navidad" },
                Views = 123,
                CreatedAt = DateTime.UtcNow.AddHours(-12),
                UpdatedAt = DateTime.UtcNow
            }
        };
        await newsArticlesCollection.InsertManyAsync(newsArticles);
        Console.WriteLine($" {newsArticles.Count} artículos de noticias creados\n");

        // ==================== LICENCIAS DE ARMAS ====================
        Console.WriteLine(" Creando solicitudes de licencias de armas...");
        var firearmLicenses = new List<FirearmLicense>
        {
            // PF - Pistola de Fuego
            new FirearmLicense
            {
                FullName = "Marcus Reed",
                DiscordId = "marcus_reed#1234",
                DateOfBirth = new DateTime(1985, 3, 15),
                PhoneNumber = "555-0101",
                Email = "marcus.reed@email.com",
                Address = "1234 Grove Street, Los Santos",
                Nationality = "Estadounidense",
                IdNumber = "LS-123456789",
                IdExpiration = new DateTime(2028, 3, 15),
                LicenseType = "pf",
                CriminalRecord = "No",
                MentalHealth = "Estable",
                SubstanceAbuse = "No",
                DomesticViolence = "No",
                Reason = "Protección personal en mi domicilio. Trabajo en horarios nocturnos.",
                Training = "Curso básico de manejo de armas - 40 horas",
                Firearms = "[{\"type\":\"Pistola\",\"brand\":\"Glock\",\"model\":\"19\",\"caliber\":\"9mm\"}]",
                References = "[{\"name\":\"John Carter\",\"phone\":\"555-0201\",\"relationship\":\"Colega\"},{\"name\":\"Sarah Davis\",\"phone\":\"555-0202\",\"relationship\":\"Vecina\"}]",
                Status = "approved",
                ApplicationNumber = "FL-20241201-1234",
                ReviewedBy = "Admin",
                ReviewDate = DateTime.UtcNow.AddDays(-30),
                LicenseNumber = "PF-20241101-5678",
                ExpirationDate = DateTime.UtcNow.AddYears(2),
                Communications = "[{\"message\":\"Su solicitud ha sido aprobada\",\"timestamp\":\"" + DateTime.UtcNow.AddDays(-30).ToString("o") + "\",\"messageType\":\"approved\",\"sender\":\"admin\"}]",
                CreatedAt = DateTime.UtcNow.AddDays(-45),
                UpdatedAt = DateTime.UtcNow.AddDays(-30)
            },
            // CCW - Porte Oculto
            new FirearmLicense
            {
                FullName = "Tony Martinez",
                DiscordId = "tony_martinez#5678",
                DateOfBirth = new DateTime(1988, 11, 8),
                PhoneNumber = "555-0103",
                Email = "tony.martinez@email.com",
                Address = "910 Del Perro Beach, Los Santos",
                Nationality = "Estadounidense",
                IdNumber = "LS-987654321",
                IdExpiration = new DateTime(2027, 11, 8),
                LicenseType = "ccw",
                CriminalRecord = "No",
                MentalHealth = "Estable",
                SubstanceAbuse = "No",
                DomesticViolence = "No",
                Reason = "Trabajo como transportista de valores y necesito protección.",
                Training = "Certificado CCW - 80 horas + Recalificación anual",
                Firearms = "[{\"type\":\"Pistola\",\"brand\":\"Sig Sauer\",\"model\":\"P365\",\"caliber\":\"9mm\"}]",
                References = "[{\"name\":\"Security Corp\",\"phone\":\"555-0301\",\"relationship\":\"Empleador\"},{\"name\":\"Thomas Wilson\",\"phone\":\"555-0302\",\"relationship\":\"Supervisor\"}]",
                Status = "pending",
                ApplicationNumber = "FL-20241128-5678",
                Communications = "[{\"message\":\"Solicitud recibida. Procesando verificación.\",\"timestamp\":\"" + DateTime.UtcNow.AddDays(-5).ToString("o") + "\",\"messageType\":\"custom\",\"sender\":\"admin\"}]",
                CreatedAt = DateTime.UtcNow.AddDays(-5),
                UpdatedAt = DateTime.UtcNow.AddDays(-5)
            },
            // GC - Gun Collector
            new FirearmLicense
            {
                FullName = "Sarah Johnson",
                DiscordId = "sarah_collector#9012",
                DateOfBirth = new DateTime(1975, 4, 8),
                PhoneNumber = "555-0105",
                Email = "sarah.johnson@email.com",
                Address = "987 Collector Lane, Los Santos",
                Nationality = "Estadounidense",
                IdNumber = "LS-456789123",
                IdExpiration = new DateTime(2026, 4, 8),
                LicenseType = "gc",
                CriminalRecord = "No",
                MentalHealth = "Estable",
                SubstanceAbuse = "No",
                DomesticViolence = "No",
                Reason = "Coleccionista de armas históricas. Colección valuada en más de $50,000.",
                Training = "Miembro de National Rifle Association - 15 años",
                Firearms = "[{\"type\":\"Rifle\",\"brand\":\"Winchester\",\"model\":\"1873\",\"caliber\":\".44-40\"},{\"type\":\"Pistola\",\"brand\":\"Colt\",\"model\":\"SAA\",\"caliber\":\".45\"},{\"type\":\"Rifle\",\"brand\":\"Springfield\",\"model\":\"1903\",\"caliber\":\".30-06\"}]",
                References = "[{\"name\":\"Historical Arms Museum\",\"phone\":\"555-0401\",\"relationship\":\"Institución\"},{\"name\":\"Dr. William Harris\",\"phone\":\"555-0402\",\"relationship\":\"Historiador\"}]",
                Status = "approved",
                ApplicationNumber = "FL-20241115-9012",
                ReviewedBy = "Admin",
                ReviewDate = DateTime.UtcNow.AddDays(-10),
                LicenseNumber = "GC-20241115-3456",
                ExpirationDate = DateTime.UtcNow.AddYears(2),
                Communications = "[{\"message\":\"Verificación completada.\",\"timestamp\":\"" + DateTime.UtcNow.AddDays(-12).ToString("o") + "\",\"messageType\":\"custom\",\"sender\":\"admin\"},{\"message\":\"Su solicitud ha sido aprobada\",\"timestamp\":\"" + DateTime.UtcNow.AddDays(-10).ToString("o") + "\",\"messageType\":\"approved\",\"sender\":\"admin\"}]",
                CreatedAt = DateTime.UtcNow.AddDays(-15),
                UpdatedAt = DateTime.UtcNow.AddDays(-10)
            },
            // LEO CCW - Law Enforcement Officer
            new FirearmLicense
            {
                FullName = "Officer Carlos Martinez",
                DiscordId = "officer_martinez#0001",
                DateOfBirth = new DateTime(1986, 2, 14),
                PhoneNumber = "555-0107",
                Email = "c.martinez@lscsd.gov",
                Address = "100 Officer Road, Los Santos",
                Nationality = "Estadounidense",
                IdNumber = "LSCSD-001234",
                IdExpiration = new DateTime(2027, 2, 14),
                BadgeNumber = "LSCSD-5678",
                LicenseType = "leo-ccw",
                CriminalRecord = "No",
                MentalHealth = "Estable - Evaluación anual aprobada",
                SubstanceAbuse = "No",
                DomesticViolence = "No",
                Reason = "Oficial de policía en servicio activo. Requiero porte fuera de servicio.",
                Training = "Academia de Policía LSCSD + Recertificación trimestral",
                Firearms = "[{\"type\":\"Pistola\",\"brand\":\"Glock\",\"model\":\"22\",\"caliber\":\".40 S&W\"},{\"type\":\"Pistola\",\"brand\":\"Glock\",\"model\":\"43\",\"caliber\":\"9mm\"}]",
                References = "[{\"name\":\"Sgt. Thompson\",\"phone\":\"555-0501\",\"relationship\":\"Supervisor\"},{\"name\":\"Captain Williams\",\"phone\":\"555-0502\",\"relationship\":\"Comandante\"}]",
                Department = "Los Santos County Sheriff Department",
                Rank = "Deputy Sheriff",
                YearsOfService = "8 años",
                Supervisor = "Sergeant Thompson",
                Status = "pending",
                ApplicationNumber = "FL-20241130-7890",
                Communications = "[{\"message\":\"Verificando credenciales LEO.\",\"timestamp\":\"" + DateTime.UtcNow.AddDays(-2).ToString("o") + "\",\"messageType\":\"custom\",\"sender\":\"admin\"}]",
                CreatedAt = DateTime.UtcNow.AddDays(-2),
                UpdatedAt = DateTime.UtcNow.AddDays(-2)
            },
            // HL - Hunting License
            new FirearmLicense
            {
                FullName = "Daniel Clark",
                DiscordId = "daniel_hunter#3456",
                DateOfBirth = new DateTime(1990, 7, 22),
                PhoneNumber = "555-0109",
                Email = "daniel.clark@email.com",
                Address = "654 Forest Road, Blaine County",
                Nationality = "Estadounidense",
                IdNumber = "LS-789123456",
                IdExpiration = new DateTime(2029, 7, 22),
                LicenseType = "hl",
                CriminalRecord = "No",
                MentalHealth = "Estable",
                SubstanceAbuse = "No",
                DomesticViolence = "No",
                Reason = "Caza deportiva y control de fauna en terrenos privados.",
                Training = "Curso de caza segura - 60 horas + Certificación estatal",
                Firearms = "[{\"type\":\"Rifle\",\"brand\":\"Remington\",\"model\":\"700\",\"caliber\":\".308\"},{\"type\":\"Escopeta\",\"brand\":\"Mossberg\",\"model\":\"500\",\"caliber\":\"12GA\"}]",
                References = "[{\"name\":\"Hunters Association\",\"phone\":\"555-0601\",\"relationship\":\"Organización\"},{\"name\":\"Mike Patterson\",\"phone\":\"555-0602\",\"relationship\":\"Instructor\"}]",
                Status = "pending-user",
                ApplicationNumber = "FL-20241125-2345",
                Communications = "[{\"message\":\"Necesitamos confirmación de su certificado de entrenamiento.\",\"timestamp\":\"" + DateTime.UtcNow.AddDays(-3).ToString("o") + "\",\"messageType\":\"pending-user\",\"sender\":\"admin\"}]",
                CreatedAt = DateTime.UtcNow.AddDays(-7),
                UpdatedAt = DateTime.UtcNow.AddDays(-3)
            }
        };
        await firearmLicensesCollection.InsertManyAsync(firearmLicenses);
        Console.WriteLine($" {firearmLicenses.Count} solicitudes de licencias creadas\n");

        // ==================== FORMULARIOS DINÁMICOS ====================
        Console.WriteLine(" Creando formularios dinámicos...");
        var dynamicForms = new List<DynamicForm>
        {
            new DynamicForm
            {
                Title = "Solicitud de Ascenso a Sargento",
                Description = "Formulario para oficiales interesados en ascender al rango de Sargento",
                Category = "Recursos Humanos",
                Fields = new List<FormField>
                {
                    new FormField
                    {
                        Id = 1,
                        Type = "text",
                        Label = "Nombre Completo",
                        Placeholder = "Ingrese su nombre completo",
                        Required = true,
                        Order = 0,
                        Validation = new FieldValidation
                        {
                            MinLength = 3,
                            MaxLength = 100
                        }
                    },
                    new FormField
                    {
                        Id = 2,
                        Type = "text",
                        Label = "Número de Placa",
                        Placeholder = "Ej: LSCSD-1234",
                        Required = true,
                        Order = 1,
                        Validation = new FieldValidation
                        {
                            Pattern = "^LSCSD-\\d{4}$"
                        }
                    },
                    new FormField
                    {
                        Id = 3,
                        Type = "select",
                        Label = "Rango Actual",
                        Placeholder = "Seleccione su rango actual",
                        Required = true,
                        Order = 2,
                        Options = new List<string> { "Oficial I", "Oficial II", "Oficial III", "Cabo" }
                    },
                    new FormField
                    {
                        Id = 4,
                        Type = "number",
                        Label = "Años de Servicio",
                        Placeholder = "Años completos en el departamento",
                        Required = true,
                        Order = 3,
                        Validation = new FieldValidation
                        {
                            Min = 3,
                            Max = 40
                        }
                    },
                    new FormField
                    {
                        Id = 5,
                        Type = "textarea",
                        Label = "Motivo de la Solicitud",
                        Placeholder = "Explique por qué desea ascender a Sargento",
                        Required = true,
                        Order = 4,
                        Validation = new FieldValidation
                        {
                            MinLength = 100,
                            MaxLength = 1000
                        }
                    }
                },
                Settings = new FormSettings
                {
                    RequireAuth = true,
                    AllowAnonymous = false,
                    NotifyOnSubmit = true,
                    NotificationEmails = new List<string> { "rrhh@lscsd.gov" },
                    SuccessMessage = "¡Su solicitud de ascenso ha sido recibida! Le notificaremos cuando sea revisada."
                },
                Status = "active",
                SubmissionsCount = 12,
                CreatedBy = "admin",
                CreatedAt = DateTime.UtcNow.AddDays(-30),
                UpdatedAt = DateTime.UtcNow.AddDays(-30)
            },
            new DynamicForm
            {
                Title = "Inscripción Academia de Policía",
                Description = "Formulario de inscripción para nuevos reclutas interesados en unirse a LSCSD",
                Category = "Academia",
                Fields = new List<FormField>
                {
                    new FormField
                    {
                        Id = 1,
                        Type = "text",
                        Label = "Nombre Completo",
                        Placeholder = "Nombre y apellido",
                        Required = true,
                        Order = 0
                    },
                    new FormField
                    {
                        Id = 2,
                        Type = "email",
                        Label = "Correo Electrónico",
                        Placeholder = "correo@ejemplo.com",
                        Required = true,
                        Order = 1
                    },
                    new FormField
                    {
                        Id = 3,
                        Type = "phone",
                        Label = "Teléfono",
                        Placeholder = "555-1234",
                        Required = true,
                        Order = 2
                    },
                    new FormField
                    {
                        Id = 4,
                        Type = "date",
                        Label = "Fecha de Nacimiento",
                        Required = true,
                        Order = 3
                    },
                    new FormField
                    {
                        Id = 5,
                        Type = "select",
                        Label = "Nivel Educativo",
                        Required = true,
                        Order = 4,
                        Options = new List<string> { "Secundaria", "Técnico", "Universidad (En curso)", "Universidad (Completa)", "Posgrado" }
                    },
                    new FormField
                    {
                        Id = 6,
                        Type = "radio",
                        Label = "¿Tiene experiencia militar?",
                        Required = true,
                        Order = 5,
                        Options = new List<string> { "Sí", "No" }
                    },
                    new FormField
                    {
                        Id = 7,
                        Type = "checkbox",
                        Label = "Idiomas que domina",
                        Required = false,
                        Order = 6,
                        Options = new List<string> { "Inglés", "Español", "Francés", "Alemán", "Otro" }
                    },
                    new FormField
                    {
                        Id = 8,
                        Type = "textarea",
                        Label = "¿Por qué quiere ser oficial de policía?",
                        Placeholder = "Describa su motivación...",
                        Required = true,
                        Order = 7,
                        Validation = new FieldValidation
                        {
                            MinLength = 50,
                            MaxLength = 500
                        }
                    }
                },
                Settings = new FormSettings
                {
                    RequireAuth = false,
                    AllowAnonymous = true,
                    NotifyOnSubmit = true,
                    MaxSubmissions = 0,
                    NotificationEmails = new List<string> { "academy@lscsd.gov", "recruitment@lscsd.gov" },
                    SuccessMessage = "¡Gracias por su interés en LSCSD! Revisaremos su solicitud y nos pondremos en contacto pronto."
                },
                Status = "active",
                SubmissionsCount = 45,
                CreatedBy = "admin",
                CreatedAt = DateTime.UtcNow.AddDays(-45),
                UpdatedAt = DateTime.UtcNow.AddDays(-45)
            },
            new DynamicForm
            {
                Title = "Solicitud de Vacaciones",
                Description = "Formulario interno para solicitar días de vacaciones",
                Category = "Recursos Humanos",
                Fields = new List<FormField>
                {
                    new FormField
                    {
                        Id = 1,
                        Type = "text",
                        Label = "Nombre del Empleado",
                        Required = true,
                        Order = 0
                    },
                    new FormField
                    {
                        Id = 2,
                        Type = "text",
                        Label = "Número de Placa/ID",
                        Required = true,
                        Order = 1
                    },
                    new FormField
                    {
                        Id = 3,
                        Type = "date",
                        Label = "Fecha de Inicio",
                        Required = true,
                        Order = 2
                    },
                    new FormField
                    {
                        Id = 4,
                        Type = "date",
                        Label = "Fecha de Fin",
                        Required = true,
                        Order = 3
                    },
                    new FormField
                    {
                        Id = 5,
                        Type = "textarea",
                        Label = "Motivo (Opcional)",
                        Placeholder = "Puede proporcionar detalles adicionales",
                        Required = false,
                        Order = 4
                    }
                },
                Settings = new FormSettings
                {
                    RequireAuth = true,
                    AllowAnonymous = false,
                    NotifyOnSubmit = true,
                    NotificationEmails = new List<string> { "rrhh@lscsd.gov" },
                    SuccessMessage = "Su solicitud de vacaciones ha sido enviada a Recursos Humanos."
                },
                Status = "active",
                SubmissionsCount = 67,
                CreatedBy = "admin",
                CreatedAt = DateTime.UtcNow.AddDays(-60),
                UpdatedAt = DateTime.UtcNow.AddDays(-60)
            },
            new DynamicForm
            {
                Title = "Evaluación de Desempeño Anual",
                Description = "Formulario de autoevaluación para revisión anual de desempeño",
                Category = "Recursos Humanos",
                Fields = new List<FormField>
                {
                    new FormField
                    {
                        Id = 1,
                        Type = "text",
                        Label = "Nombre del Empleado",
                        Required = true,
                        Order = 0
                    },
                    new FormField
                    {
                        Id = 2,
                        Type = "select",
                        Label = "Departamento",
                        Required = true,
                        Order = 1,
                        Options = new List<string> { "Patrulla", "Detectives", "Tráfico", "SWAT", "Administración", "Custodia" }
                    },
                    new FormField
                    {
                        Id = 3,
                        Type = "select",
                        Label = "Calificación de Trabajo en Equipo",
                        Required = true,
                        Order = 2,
                        Options = new List<string> { "Excelente", "Muy Bueno", "Bueno", "Aceptable", "Necesita Mejorar" }
                    },
                    new FormField
                    {
                        Id = 4,
                        Type = "select",
                        Label = "Calificación de Comunicación",
                        Required = true,
                        Order = 3,
                        Options = new List<string> { "Excelente", "Muy Bueno", "Bueno", "Aceptable", "Necesita Mejorar" }
                    },
                    new FormField
                    {
                        Id = 5,
                        Type = "textarea",
                        Label = "Logros del Año",
                        Placeholder = "Describa sus principales logros este año",
                        Required = true,
                        Order = 4
                    },
                    new FormField
                    {
                        Id = 6,
                        Type = "textarea",
                        Label = "Áreas de Mejora",
                        Placeholder = "Identifique áreas donde puede mejorar",
                        Required = true,
                        Order = 5
                    },
                    new FormField
                    {
                        Id = 7,
                        Type = "textarea",
                        Label = "Objetivos para el Próximo Año",
                        Placeholder = "Establezca objetivos profesionales",
                        Required = true,
                        Order = 6
                    }
                },
                Settings = new FormSettings
                {
                    RequireAuth = true,
                    AllowAnonymous = false,
                    NotifyOnSubmit = true,
                    NotificationEmails = new List<string> { "rrhh@lscsd.gov", "supervisors@lscsd.gov" },
                    SuccessMessage = "Su evaluación ha sido enviada. Su supervisor la revisará próximamente.",
                    CloseDate = new DateTime(2025, 12, 31)
                },
                Status = "active",
                SubmissionsCount = 23,
                CreatedBy = "admin",
                CreatedAt = DateTime.UtcNow.AddDays(-20),
                UpdatedAt = DateTime.UtcNow.AddDays(-20)
            },
            new DynamicForm
            {
                Title = "Sugerencias de Mejora Operativa",
                Description = "Comparta sus ideas para mejorar las operaciones del departamento",
                Category = "Operaciones",
                Fields = new List<FormField>
                {
                    new FormField
                    {
                        Id = 1,
                        Type = "text",
                        Label = "Título de la Sugerencia",
                        Required = true,
                        Order = 0
                    },
                    new FormField
                    {
                        Id = 2,
                        Type = "select",
                        Label = "Categoría",
                        Required = true,
                        Order = 1,
                        Options = new List<string> { "Equipamiento", "Procedimientos", "Tecnología", "Entrenamiento", "Instalaciones", "Comunicaciones", "Otro" }
                    },
                    new FormField
                    {
                        Id = 3,
                        Type = "textarea",
                        Label = "Descripción de la Sugerencia",
                        Placeholder = "Explique su idea en detalle",
                        Required = true,
                        Order = 2,
                        Validation = new FieldValidation
                        {
                            MinLength = 50
                        }
                    },
                    new FormField
                    {
                        Id = 4,
                        Type = "textarea",
                        Label = "Beneficios Esperados",
                        Placeholder = "¿Qué mejoras traería esta sugerencia?",
                        Required = true,
                        Order = 3
                    },
                    new FormField
                    {
                        Id = 5,
                        Type = "radio",
                        Label = "¿Desea permanecer anónimo?",
                        Required = true,
                        Order = 4,
                        Options = new List<string> { "Sí, mantener anónimo", "No, pueden contactarme" }
                    }
                },
                Settings = new FormSettings
                {
                    RequireAuth = false,
                    AllowAnonymous = true,
                    NotifyOnSubmit = true,
                    NotificationEmails = new List<string> { "operations@lscsd.gov" },
                    SuccessMessage = "¡Gracias por su sugerencia! Todas las ideas son valiosas para nosotros."
                },
                Status = "active",
                SubmissionsCount = 8,
                CreatedBy = "admin",
                CreatedAt = DateTime.UtcNow.AddDays(-10),
                UpdatedAt = DateTime.UtcNow.AddDays(-10)
            }
        };
        await dynamicFormsCollection.InsertManyAsync(dynamicForms);
        Console.WriteLine($" {dynamicForms.Count} formularios dinámicos creados\n");

        // ==================== RESUMEN ====================
        Console.WriteLine("");
        Console.WriteLine(" PRECARGA DE DATOS COMPLETADA");
        Console.WriteLine("");
        Console.WriteLine($" Usuarios:              {users.Count}");
        Console.WriteLine($" Personajes:            {characters.Count}");
        Console.WriteLine($" Reportes:              {reports.Count}");
        Console.WriteLine($" Armas perdidas:        {lostWeapons.Count}");
        Console.WriteLine($" Mensajes de contacto:  {contactMessages.Count}");
        Console.WriteLine($" Artículos de noticias: {newsArticles.Count}");
        Console.WriteLine($" Licencias de armas:    {firearmLicenses.Count}");
        Console.WriteLine($" Formularios dinámicos: {dynamicForms.Count}");
        Console.WriteLine("");
        Console.WriteLine($"\n Total de documentos: {users.Count + characters.Count + reports.Count + lostWeapons.Count + contactMessages.Count + newsArticles.Count + firearmLicenses.Count + dynamicForms.Count}");
        Console.WriteLine("\n ¡La base de datos está lista para usar!");
    }
}
