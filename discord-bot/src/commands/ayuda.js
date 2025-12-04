import { SlashCommandBuilder } from 'discord.js';
import { createInfoEmbed, COLORS } from '../utils/embeds.js';

export default {
  data: new SlashCommandBuilder()
    .setName('ayuda')
    .setDescription('Muestra todos los comandos disponibles del bot'),

  async execute(interaction) {
    const embed = createInfoEmbed(
      '📚 Comandos del LSCSD Bot',
      'Aquí están todos los comandos disponibles:'
    )
    .setColor(COLORS.PRIMARY)
    .addFields(
      {
        name: '👮 Comandos de Información',
        value: 
          '`/rango` - Ver tu rango y estadísticas\n' +
          '`/stats` - Estadísticas del departamento\n' +
          '`/formularios` - Ver formularios disponibles\n' +
          '`/ayuda` - Muestra este mensaje',
        inline: false
      },
      {
        name: '📝 Comandos de Solicitudes',
        value:
          '`/solicitar ascenso` - Solicitar un ascenso\n' +
          '`/solicitar vacaciones` - Solicitar días de vacaciones\n' +
          '`/formulario` - Responder un formulario específico',
        inline: false
      },
      {
        name: '🔧 Comandos de Administración',
        value:
          '`/sync-roles` - Sincronizar roles con la BD\n' +
          '`/revisar-solicitud` - Revisar solicitudes pendientes\n' +
          '`/anuncio` - Crear un anuncio oficial',
        inline: false
      },
      {
        name: '🔗 Enlaces Útiles',
        value:
          '[Sitio Web](https://lscsd.gov) | [Portal Intranet](https://lscsd.gov/intranet) | [Reglamento](https://lscsd.gov/handbook)',
        inline: false
      }
    )
    .setThumbnail('https://i.imgur.com/lscsd-badge.png') // Reemplazar con tu logo
    .setFooter({ 
      text: 'Los Santos County Sheriff\'s Department',
      iconURL: 'https://i.imgur.com/lscsd-badge.png'
    });

    await interaction.reply({ embeds: [embed] });
  },
};
