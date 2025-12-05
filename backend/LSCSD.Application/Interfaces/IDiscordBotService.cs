namespace LSCSD.Application.Interfaces;

public interface IDiscordBotService
{
    Task<bool> SendDirectMessageAsync(string discordId, string message);
    Task<bool> SendEmbedMessageAsync(string discordId, string title, string description, string color = "5865F2");
}
