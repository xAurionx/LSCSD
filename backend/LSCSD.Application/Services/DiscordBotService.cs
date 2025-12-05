using LSCSD.Application.Interfaces;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using System.Text;
using System.Text.Json;

namespace LSCSD.Application.Services;

/// <summary>
/// Service to communicate with the Discord Bot
/// Instead of calling Discord API directly, this delegates to the existing Discord bot
/// </summary>
public class DiscordBotService : IDiscordBotService
{
    private readonly HttpClient _httpClient;
    private readonly IConfiguration _configuration;
    private readonly ILogger<DiscordBotService> _logger;
    private readonly string _botApiUrl;

    public DiscordBotService(
        IHttpClientFactory httpClientFactory,
        IConfiguration configuration,
        ILogger<DiscordBotService> logger)
    {
        _httpClient = httpClientFactory.CreateClient();
        _configuration = configuration;
        _logger = logger;
        _botApiUrl = _configuration["Discord:BotApiUrl"] ?? "http://localhost:3000";
    }

    public async Task<bool> SendDirectMessageAsync(string discordId, string message)
    {
        try
        {
            var payload = new
            {
                discordId = discordId,
                message = message
            };

            var jsonContent = JsonSerializer.Serialize(payload);
            var content = new StringContent(jsonContent, Encoding.UTF8, "application/json");

            var response = await _httpClient.PostAsync(
                $"{_botApiUrl}/api/send-dm",
                content
            );

            if (response.IsSuccessStatusCode)
            {
                _logger.LogInformation("✅ DM enviado exitosamente a {DiscordId} vía bot", discordId);
                return true;
            }

            var errorContent = await response.Content.ReadAsStringAsync();
            _logger.LogError("❌ Error enviando DM. Status: {Status}, Error: {Error}", 
                response.StatusCode, errorContent);
            return false;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "❌ Error comunicándose con el bot para enviar DM a {DiscordId}", discordId);
            return false;
        }
    }

    public async Task<bool> SendEmbedMessageAsync(string discordId, string title, string description, string color = "5865F2")
    {
        try
        {
            var payload = new
            {
                discordId = discordId,
                title = title,
                description = description,
                color = color
            };

            var jsonContent = JsonSerializer.Serialize(payload);
            var content = new StringContent(jsonContent, Encoding.UTF8, "application/json");

            var response = await _httpClient.PostAsync(
                $"{_botApiUrl}/api/send-embed",
                content
            );

            if (response.IsSuccessStatusCode)
            {
                _logger.LogInformation("✅ Embed enviado exitosamente a {DiscordId} vía bot", discordId);
                return true;
            }

            var errorContent = await response.Content.ReadAsStringAsync();
            _logger.LogError("❌ Error enviando embed. Status: {Status}, Error: {Error}", 
                response.StatusCode, errorContent);
            return false;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "❌ Error comunicándose con el bot para enviar embed a {DiscordId}", discordId);
            return false;
        }
    }
}

