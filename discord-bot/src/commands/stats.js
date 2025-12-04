import { SlashCommandBuilder } from 'discord.js';
import { api } from '../config/api.js';
import { createStatsEmbed, createErrorEmbed } from '../utils/embeds.js';

export default {
  data: new SlashCommandBuilder()
    .setName('stats')
    .setDescription('Muestra estadísticas del departamento'),

  async execute(interaction) {
    await interaction.deferReply();

    try {
      // Obtener estadísticas de diferentes endpoints
      const [usersRes, charactersRes, reportsRes, formsRes] = await Promise.all([
        api.users.getAll(),
        api.characters.getAll(),
        api.reports.getAll(),
        api.forms.getDashboardStats(),
      ]);

      const users = usersRes.data;
      const characters = charactersRes.data;
      const reports = reportsRes.data;
      const formStats = formsRes.data;

      // Calcular estadísticas
      const stats = {
        activeOfficers: characters.filter(c => c.status === 'active').length,
        totalOfficers: characters.length,
        monthlyReports: reports.filter(r => {
          const reportDate = new Date(r.createdAt);
          const now = new Date();
          return reportDate.getMonth() === now.getMonth() &&
                 reportDate.getFullYear() === now.getFullYear();
        }).length,
        totalReports: reports.length,
        arrests: reports.reduce((sum, r) => sum + (r.arrestsMade || 0), 0),
        activePatrols: characters.filter(c => c.status === 'on-duty').length,
        totalForms: formStats.totalForms || 0,
        pendingRequests: formStats.pendingSubmissions || 0,
      };

      const embed = createStatsEmbed(stats);

      // Información adicional
      embed.addFields(
        {
          name: '👥 Personal',
          value:
            `✅ Activos: ${stats.activeOfficers}\n` +
            `📊 Total: ${stats.totalOfficers}\n` +
            `🚓 En servicio: ${stats.activePatrols}`,
          inline: true
        },
        {
          name: '📝 Reportes',
          value:
            `📅 Este mes: ${stats.monthlyReports}\n` +
            `📊 Total: ${stats.totalReports}\n` +
            `🎯 Arrestos: ${stats.arrests}`,
          inline: true
        },
        {
          name: '📋 Formularios',
          value:
            `📂 Disponibles: ${stats.totalForms}\n` +
            `⏳ Pendientes: ${stats.pendingRequests}\n` +
            `✅ Estado: Operativo`,
          inline: true
        }
      );

      await interaction.editReply({ embeds: [embed] });

    } catch (error) {
      console.error('Error en comando /stats:', error);
      
      const embed = createErrorEmbed(
        'Error al obtener estadísticas',
        'No se pudo conectar con el servidor. Intenta más tarde.'
      );
      
      await interaction.editReply({ embeds: [embed] });
    }
  },
};
