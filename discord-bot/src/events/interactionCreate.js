import { Events } from 'discord.js';

export default {
  name: Events.InteractionCreate,
  async execute(interaction) {
    if (!interaction.isChatInputCommand()) return;

    const command = interaction.client.commands.get(interaction.commandName);

    if (!command) {
      console.error(`❌ No se encontró el comando: ${interaction.commandName}`);
      return;
    }

    try {
      console.log(`🔹 ${interaction.user.tag} ejecutó /${interaction.commandName}`);
      await command.execute(interaction);
    } catch (error) {
      console.error(`❌ Error en comando ${interaction.commandName}:`, error);
      
      const errorReply = {
        content: '❌ Hubo un error al ejecutar este comando!',
        ephemeral: true
      };

      if (interaction.replied || interaction.deferred) {
        await interaction.followUp(errorReply);
      } else {
        await interaction.reply(errorReply);
      }
    }
  },
};
