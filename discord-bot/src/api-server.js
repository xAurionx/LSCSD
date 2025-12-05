import express from 'express';
import bodyParser from 'body-parser';

/**
 * Creates an HTTP API server for the Discord bot
 * This allows the backend to send messages through the bot
 */
export function createApiServer(client) {
  const app = express();
  const PORT = process.env.BOT_API_PORT || 3000;

  app.use(bodyParser.json());

  // Health check
  app.get('/health', (req, res) => {
    res.json({ 
      status: 'ok', 
      bot: client.user?.tag || 'Not ready',
      uptime: process.uptime()
    });
  });

  // Send direct message
  app.post('/api/send-dm', async (req, res) => {
    try {
      const { discordId, message } = req.body;

      console.log(`📨 Intentando enviar DM a Discord ID: ${discordId}`);

      if (!discordId || !message) {
        return res.status(400).json({ 
          success: false, 
          error: 'discordId and message are required' 
        });
      }

      // Verificar que discordId sea un número válido (snowflake)
      if (!/^\d+$/.test(discordId)) {
        console.error(`❌ Discord ID inválido: ${discordId} (debe ser un número)`);
        return res.status(400).json({ 
          success: false, 
          error: `Invalid Discord ID format: "${discordId}". Must be a numeric snowflake.` 
        });
      }

      // Fetch user
      let user;
      try {
        user = await client.users.fetch(discordId);
      } catch (fetchError) {
        console.error(`❌ Usuario no encontrado: ${discordId}`, fetchError.message);
        return res.status(404).json({ 
          success: false, 
          error: `User not found with Discord ID: ${discordId}` 
        });
      }

      if (!user) {
        return res.status(404).json({ 
          success: false, 
          error: 'User not found' 
        });
      }

      // Send DM
      await user.send(message);

      console.log(`✅ DM enviado a ${user.tag} (${discordId})`);

      res.json({ 
        success: true, 
        message: 'DM sent successfully',
        recipient: user.tag
      });

    } catch (error) {
      console.error('❌ Error enviando DM:', error);
      
      res.status(500).json({ 
        success: false, 
        error: error.message 
      });
    }
  });

  // Send embed message
  app.post('/api/send-embed', async (req, res) => {
    try {
      const { discordId, title, description, color } = req.body;

      console.log(`📨 Intentando enviar Embed a Discord ID: ${discordId}`);

      if (!discordId || (!title && !description)) {
        return res.status(400).json({ 
          success: false, 
          error: 'discordId and at least title or description are required' 
        });
      }

      // Verificar que discordId sea un número válido (snowflake)
      if (!/^\d+$/.test(discordId)) {
        console.error(`❌ Discord ID inválido: ${discordId} (debe ser un número)`);
        return res.status(400).json({ 
          success: false, 
          error: `Invalid Discord ID format: "${discordId}". Must be a numeric snowflake.` 
        });
      }

      // Fetch user
      let user;
      try {
        user = await client.users.fetch(discordId);
      } catch (fetchError) {
        console.error(`❌ Usuario no encontrado: ${discordId}`, fetchError.message);
        return res.status(404).json({ 
          success: false, 
          error: `User not found with Discord ID: ${discordId}` 
        });
      }

      if (!user) {
        return res.status(404).json({ 
          success: false, 
          error: 'User not found' 
        });
      }

      // Create embed
      const embed = {
        title: title || 'LSCSD Notification',
        description: description || '',
        color: parseInt(color || '5865F2', 16),
        timestamp: new Date().toISOString(),
        footer: {
          text: 'Los Santos County Sheriff\'s Department'
        }
      };

      // Send embed
      await user.send({ embeds: [embed] });

      console.log(`✅ Embed enviado a ${user.tag} (${discordId})`);

      res.json({ 
        success: true, 
        message: 'Embed sent successfully',
        recipient: user.tag
      });

    } catch (error) {
      console.error('❌ Error enviando embed:', error);
      
      res.status(500).json({ 
        success: false, 
        error: error.message 
      });
    }
  });

  // Start server
  app.listen(PORT, () => {
    console.log(`🌐 Bot API server listening on port ${PORT}`);
    console.log(`   http://localhost:${PORT}/health`);
  });

  return app;
}
