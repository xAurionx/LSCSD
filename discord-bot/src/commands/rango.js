import { SlashCommandBuilder } from 'discord.js';
import { api } from '../config/api.js';
import { createProfileEmbed, createErrorEmbed } from '../utils/embeds.js';
import { getUserRank } from '../utils/permissions.js';

export default {
  data: new SlashCommandBuilder()
    .setName('rango')
    .setDescription('Muestra tu rango y estadísticas personales')
    .addUserOption(option =>
      option
        .setName('usuario')
        .setDescription('Usuario a consultar (opcional)')
        .setRequired(false)
    ),

  async execute(interaction) {
    await interaction.deferReply();

    const targetUser = interaction.options.getUser('usuario') || interaction.user;
    const targetMember = await interaction.guild.members.fetch(targetUser.id);

    try {
      // Buscar usuario en la base de datos
      const response = await api.users.getByDiscordId(targetUser.id);
      const user = response.data;

      if (!user || !user.characters || user.characters.length === 0) {
        const embed = createErrorEmbed(
          'Usuario no encontrado',
          `${targetUser.tag} no está registrado en el sistema del LSCSD.`
        );
        return await interaction.editReply({ embeds: [embed] });
      }

      // Obtener personaje principal (primero en el array)
      const character = user.characters[0];

      // Obtener rango de Discord
      const discordRank = getUserRank(targetMember);
      const rank = discordRank || character.rank || 'Recluta';

      // Crear embed de perfil
      const embed = createProfileEmbed(user, character, rank);

      // Agregar información adicional
      if (character.bio) {
        embed.addFields({ 
          name: '📝 Biografía', 
          value: character.bio.substring(0, 200) + (character.bio.length > 200 ? '...' : ''),
          inline: false 
        });
      }

      // Estadísticas del oficial
      embed.addFields({
        name: '📊 Estadísticas',
        value:
          `🚓 Patrullas: ${character.stats?.patrols || 0}\n` +
          `📝 Reportes: ${character.stats?.reports || 0}\n` +
          `🎯 Arrestos: ${character.stats?.arrests || 0}\n` +
          `🎖️ Méritos: ${character.stats?.merits || 0}`,
        inline: true
      });

      await interaction.editReply({ embeds: [embed] });

    } catch (error) {
      console.error('Error en comando /rango:', error);
      
      const embed = createErrorEmbed(
        'Error al obtener información',
        'No se pudo conectar con la base de datos. Intenta más tarde.'
      );
      
      await interaction.editReply({ embeds: [embed] });
    }
  },
};
