using LSCSD.Infrastructure.Configuration;
using LSCSD.Infrastructure.Data;
using LSCSD.Infrastructure.Repositories;
using LSCSD.Application.Services;
using LSCSD.Application.Interfaces;
using LSCSD.Domain.Entities;
using LSCSD.Domain.Interfaces;
using DotNetEnv;

// Cargar variables de entorno desde .env
var envPath = Path.Combine(Directory.GetCurrentDirectory(), "..", ".env");
if (File.Exists(envPath))
{
    Env.Load(envPath);
}

var builder = WebApplication.CreateBuilder(args);

// Add MongoDB Settings from environment variables or appsettings.json
var mongoDbSettings = new MongoDbSettings
{
    ConnectionString = Environment.GetEnvironmentVariable("MONGODB_CONNECTION_STRING") 
        ?? builder.Configuration["MongoDbSettings:ConnectionString"] 
        ?? "mongodb://localhost:27017",
    DatabaseName = Environment.GetEnvironmentVariable("MONGODB_DATABASE_NAME") 
        ?? builder.Configuration["MongoDbSettings:DatabaseName"] 
        ?? "LSCSD_DB"
};
builder.Services.AddSingleton(mongoDbSettings);

// Add MongoDB Context
builder.Services.AddSingleton<MongoDbContext>();

// Register Repositories
builder.Services.AddScoped<IRepository<Report>, ReportRepository>();
builder.Services.AddScoped<IRepository<LostWeapon>, LostWeaponRepository>();
builder.Services.AddScoped<IRepository<ContactMessage>, ContactMessageRepository>();
builder.Services.AddScoped<IRepository<NewsArticle>, NewsArticleRepository>();
builder.Services.AddScoped<IRepository<User>, UserRepository>();
builder.Services.AddScoped<IRepository<FirearmLicense>, FirearmLicenseRepository>();

// Add HttpClient for Discord API
builder.Services.AddHttpClient();

// Register Services
builder.Services.AddScoped<IReportService, ReportService>();
builder.Services.AddScoped<ILostWeaponService, LostWeaponService>();
builder.Services.AddScoped<IContactMessageService, ContactMessageService>();
builder.Services.AddScoped<INewsArticleService, NewsArticleService>();
builder.Services.AddScoped<IAuthService, AuthService>();
builder.Services.AddScoped<IFirearmLicenseService, FirearmLicenseService>();

// Add Controllers
builder.Services.AddControllers();

// Add CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp", policy =>
    {
        policy.WithOrigins(
                "http://localhost:5173", 
                "http://localhost:3000",
                "http://localhost:5500",
                "http://127.0.0.1:5500"
              )
              .AllowAnyHeader()
              .AllowAnyMethod()
              .AllowCredentials();
    });
});

// Add Swagger
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseCors("AllowReactApp");

app.UseAuthorization();

app.MapControllers();

app.Run();
