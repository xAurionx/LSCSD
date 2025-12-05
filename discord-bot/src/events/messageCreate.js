import { Events } from 'discord.js';
import axios from 'axios';

export default {
  name: Events.MessageCreate,
  async execute(message) {
    // Ignorar mensajes del bot
    if (message.author.bot) return;
    
    // Solo procesar mensajes directos (DMs)
    if (!message.channel.isDMBased()) return;

    console.log(`📩 DM recibido de ${message.author.tag}: ${message.content}`);

    try {
      // Obtener el Discord ID del usuario
      const discordId = message.author.id;
      const discordUsername = message.author.tag;
      const messageContent = message.content;
      const timestamp = new Date().toISOString();

      // Enviar el mensaje al backend para procesarlo
      const response = await axios.post(
        `${process.env.API_BASE_URL}/Discord/receive-message`,
        {
          discordId,
          discordUsername,
          message: messageContent,
          timestamp,
          messageId: message.id,
          channelId: message.channel.id
        },
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );

      if (response.data.success) {
        console.log(`✅ Mensaje de ${discordUsername} enviado al backend`);
        
        // Opcionalmente, confirmar recepción al usuario
        if (response.data.autoReply) {
          await message.reply(response.data.autoReply);
        }
      } else {
        console.log(`⚠️ Backend no procesó el mensaje: ${response.data.message}`);
      }

    } catch (error) {
      console.error('❌ Error procesando DM:', error.message);
      
      // Si hay error, informar al usuario
      try {
        await message.reply(
          '❌ Lo siento, hubo un error procesando tu mensaje. Por favor intenta de nuevo más tarde o contacta a un administrador.'
        );
      } catch (replyError) {
        console.error('❌ Error enviando mensaje de error:', replyError.message);
      }
    }
  },
};
