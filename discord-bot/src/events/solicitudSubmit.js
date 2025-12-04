import { Events, EmbedBuilder } from 'discord.js';
import { api } from '../config/api.js';
import { createSuccessEmbed, createErrorEmbed, COLORS } from '../utils/embeds.js';

export default {
  name: Events.InteractionCreate,
  async execute(interaction) {
    if (!interaction.isModalSubmit()) return;

    // Manejar solicitud de ascenso
    if (interaction.customId === 'solicitud-ascenso') {
      await handleAscensoSubmit(interaction);
    }

    // Manejar solicitud de vacaciones
    if (interaction.customId === 'solicitud-vacaciones') {
      await handleVacacionesSubmit(interaction);
    }

    // Manejar solicitud de transferencia
    if (interaction.customId === 'solicitud-transferencia') {
      await handleTransferenciaSubmit(interaction);
    }

    // Manejar solicitud de licencia
    if (interaction.customId === 'solicitud-licencia') {
      await handleLicenciaSubmit(interaction);
    }
  },
};

async function handleAscensoSubmit(interaction) {
  await interaction.deferReply({ ephemeral: true });

  const rangoActual = interaction.fields.getTextInputValue('rango-actual');
  const rangoDeseado = interaction.fields.getTextInputValue('rango-deseado');
  const tiempoServicio = interaction.fields.getTextInputValue('tiempo-servicio');
  const motivo = interaction.fields.getTextInputValue('motivo');
  const logros = interaction.fields.getTextInputValue('logros') || 'No especificado';

  try {
    // Crear reporte de solicitud en la BD
    const reportData = {
      type: 'Solicitud de Ascenso',
      description: `**Rango Actual:** ${rangoActual}\n**Rango Deseado:** ${rangoDeseado}\n**Tiempo de Servicio:** ${tiempoServicio} meses\n\n**Motivo:**\n${motivo}\n\n**Logros:**\n${logros}`,
      authorId: interaction.user.id,
      status: 'pending',
    };

    await api.reports.create(reportData);

    const embed = createSuccessEmbed(
      'Solicitud de Ascenso Enviada',
      `✅ Tu solicitud de ascenso a **${rangoDeseado}** ha sido registrada.\n\n` +
      '📋 Será revisada por el personal de Recursos Humanos.\n' +
      '🔔 Recibirás una notificación cuando sea procesada.'
    );

    await interaction.editReply({ embeds: [embed] });

    // Enviar notificación al canal de solicitudes
    await sendNotificationToChannel(interaction, {
      title: '📈 Nueva Solicitud de Ascenso',
      fields: [
        { name: '👤 Oficial', value: `${interaction.user}`, inline: true },
        { name: '🎖️ Rango Actual', value: rangoActual, inline: true },
        { name: '⭐ Rango Deseado', value: rangoDeseado, inline: true },
        { name: '⏱️ Tiempo de Servicio', value: `${tiempoServicio} meses`, inline: true },
        { name: '📝 Motivo', value: motivo.substring(0, 200), inline: false },
      ]
    });

  } catch (error) {
    console.error('Error al enviar solicitud de ascenso:', error);
    const embed = createErrorEmbed('Error', 'No se pudo enviar la solicitud. Intenta nuevamente.');
    await interaction.editReply({ embeds: [embed] });
  }
}

async function handleVacacionesSubmit(interaction) {
  await interaction.deferReply({ ephemeral: true });

  const fechaInicio = interaction.fields.getTextInputValue('fecha-inicio');
  const fechaFin = interaction.fields.getTextInputValue('fecha-fin');
  const diasTotal = interaction.fields.getTextInputValue('dias-total');
  const motivo = interaction.fields.getTextInputValue('motivo');

  try {
    const reportData = {
      type: 'Solicitud de Vacaciones',
      description: `**Fecha de Inicio:** ${fechaInicio}\n**Fecha de Fin:** ${fechaFin}\n**Total de días:** ${diasTotal}\n\n**Motivo:**\n${motivo}`,
      authorId: interaction.user.id,
      status: 'pending',
    };

    await api.reports.create(reportData);

    const embed = createSuccessEmbed(
      'Solicitud de Vacaciones Enviada',
      `✅ Tu solicitud de **${diasTotal} días** de vacaciones ha sido registrada.\n\n` +
      `📅 Del ${fechaInicio} al ${fechaFin}\n` +
      '🔔 Recibirás una respuesta pronto.'
    );

    await interaction.editReply({ embeds: [embed] });

    await sendNotificationToChannel(interaction, {
      title: '🏖️ Nueva Solicitud de Vacaciones',
      fields: [
        { name: '👤 Oficial', value: `${interaction.user}`, inline: true },
        { name: '📅 Inicio', value: fechaInicio, inline: true },
        { name: '📅 Fin', value: fechaFin, inline: true },
        { name: '⏱️ Días', value: diasTotal, inline: true },
        { name: '📝 Motivo', value: motivo.substring(0, 200), inline: false },
      ]
    });

  } catch (error) {
    console.error('Error al enviar solicitud de vacaciones:', error);
    const embed = createErrorEmbed('Error', 'No se pudo enviar la solicitud. Intenta nuevamente.');
    await interaction.editReply({ embeds: [embed] });
  }
}

async function handleTransferenciaSubmit(interaction) {
  await interaction.deferReply({ ephemeral: true });

  const divisionActual = interaction.fields.getTextInputValue('division-actual');
  const divisionDeseada = interaction.fields.getTextInputValue('division-deseada');
  const motivo = interaction.fields.getTextInputValue('motivo');
  const experiencia = interaction.fields.getTextInputValue('experiencia') || 'No especificado';

  try {
    const reportData = {
      type: 'Solicitud de Transferencia',
      description: `**División Actual:** ${divisionActual}\n**División Deseada:** ${divisionDeseada}\n\n**Motivo:**\n${motivo}\n\n**Experiencia:**\n${experiencia}`,
      authorId: interaction.user.id,
      status: 'pending',
    };

    await api.reports.create(reportData);

    const embed = createSuccessEmbed(
      'Solicitud de Transferencia Enviada',
      `✅ Tu solicitud de transferencia a **${divisionDeseada}** ha sido registrada.\n\n` +
      '📋 Será revisada por los supervisores correspondientes.'
    );

    await interaction.editReply({ embeds: [embed] });

    await sendNotificationToChannel(interaction, {
      title: '🔄 Nueva Solicitud de Transferencia',
      fields: [
        { name: '👤 Oficial', value: `${interaction.user}`, inline: true },
        { name: '📍 División Actual', value: divisionActual, inline: true },
        { name: '🎯 División Deseada', value: divisionDeseada, inline: true },
        { name: '📝 Motivo', value: motivo.substring(0, 200), inline: false },
      ]
    });

  } catch (error) {
    console.error('Error al enviar solicitud de transferencia:', error);
    const embed = createErrorEmbed('Error', 'No se pudo enviar la solicitud. Intenta nuevamente.');
    await interaction.editReply({ embeds: [embed] });
  }
}

async function handleLicenciaSubmit(interaction) {
  await interaction.deferReply({ ephemeral: true });

  const tipo = interaction.fields.getTextInputValue('tipo');
  const fechaInicio = interaction.fields.getTextInputValue('fecha-inicio');
  const duracion = interaction.fields.getTextInputValue('duracion');
  const motivo = interaction.fields.getTextInputValue('motivo');

  try {
    const reportData = {
      type: 'Solicitud de Licencia',
      description: `**Tipo:** ${tipo}\n**Fecha de Inicio:** ${fechaInicio}\n**Duración:** ${duracion} días\n\n**Motivo:**\n${motivo}`,
      authorId: interaction.user.id,
      status: 'pending',
    };

    await api.reports.create(reportData);

    const embed = createSuccessEmbed(
      'Solicitud de Licencia Enviada',
      `✅ Tu solicitud de licencia **${tipo}** ha sido registrada.\n\n` +
      `📅 Inicio: ${fechaInicio}\n` +
      `⏱️ Duración: ${duracion} días\n` +
      '🔔 Recibirás una respuesta pronto.'
    );

    await interaction.editReply({ embeds: [embed] });

    await sendNotificationToChannel(interaction, {
      title: '🏥 Nueva Solicitud de Licencia',
      fields: [
        { name: '👤 Oficial', value: `${interaction.user}`, inline: true },
        { name: '📋 Tipo', value: tipo, inline: true },
        { name: '📅 Inicio', value: fechaInicio, inline: true },
        { name: '⏱️ Duración', value: `${duracion} días`, inline: true },
        { name: '📝 Motivo', value: motivo.substring(0, 200), inline: false },
      ]
    });

  } catch (error) {
    console.error('Error al enviar solicitud de licencia:', error);
    const embed = createErrorEmbed('Error', 'No se pudo enviar la solicitud. Intenta nuevamente.');
    await interaction.editReply({ embeds: [embed] });
  }
}

async function sendNotificationToChannel(interaction, data) {
  const channelId = process.env.CHANNEL_SOLICITUDES;
  if (!channelId) return;

  try {
    const channel = await interaction.client.channels.fetch(channelId);
    if (!channel) return;

    const embed = new EmbedBuilder()
      .setColor(COLORS.INFO)
      .setTitle(data.title)
      .addFields(data.fields)
      .setTimestamp()
      .setFooter({ text: 'LSCSD - Sistema de Solicitudes' });

    await channel.send({ embeds: [embed] });
  } catch (error) {
    console.error('Error al enviar notificación:', error);
  }
}
