import { EmbedBuilder } from 'discord.js';

// Colores corporativos del LSCSD
export const COLORS = {
  PRIMARY: 0x2B5A3C,    // Verde LSCSD
  SUCCESS: 0x43B581,   // Verde éxito
  ERROR: 0xF04747,     // Rojo error
  WARNING: 0xFAA61A,   // Amarillo advertencia
  INFO: 0x3498DB,      // Azul información
  GOLD: 0xF1C40F,      // Dorado
};

export function createSuccessEmbed(title, description) {
  return new EmbedBuilder()
    .setColor(COLORS.SUCCESS)
    .setTitle(`✅ ${title}`)
    .setDescription(description)
    .setTimestamp()
    .setFooter({ text: 'LSCSD Bot' });
}

export function createErrorEmbed(title, description) {
  return new EmbedBuilder()
    .setColor(COLORS.ERROR)
    .setTitle(`❌ ${title}`)
    .setDescription(description)
    .setTimestamp()
    .setFooter({ text: 'LSCSD Bot' });
}

export function createInfoEmbed(title, description) {
  return new EmbedBuilder()
    .setColor(COLORS.INFO)
    .setTitle(title)
    .setDescription(description)
    .setTimestamp()
    .setFooter({ text: 'LSCSD Bot' });
}

export function createWarningEmbed(title, description) {
  return new EmbedBuilder()
    .setColor(COLORS.WARNING)
    .setTitle(`⚠️ ${title}`)
    .setDescription(description)
    .setTimestamp()
    .setFooter({ text: 'LSCSD Bot' });
}

export function createProfileEmbed(user, character, rank) {
  const embed = new EmbedBuilder()
    .setColor(COLORS.PRIMARY)
    .setTitle(`👮 Perfil de ${character.name}`)
    .setThumbnail(user.avatar || 'https://i.imgur.com/default-avatar.png')
    .addFields(
      { name: '🎖️ Rango', value: rank || 'Desconocido', inline: true },
      { name: '🆔 Placa', value: character.badgeNumber || 'N/A', inline: true },
      { name: '📅 Ingreso', value: new Date(character.hireDate).toLocaleDateString('es-ES'), inline: true },
      { name: '🎯 Especialidad', value: character.specialization || 'Patrulla General', inline: true },
      { name: '⭐ Condecoraciones', value: character.awards?.length.toString() || '0', inline: true },
      { name: '📊 Estado', value: character.status === 'active' ? '🟢 Activo' : '🔴 Inactivo', inline: true }
    )
    .setTimestamp()
    .setFooter({ text: 'Los Santos County Sheriff\'s Department' });

  return embed;
}

export function createFormEmbed(form) {
  const embed = new EmbedBuilder()
    .setColor(COLORS.PRIMARY)
    .setTitle(`📋 ${form.title}`)
    .setDescription(form.description || 'Sin descripción')
    .addFields(
      { name: '📁 Categoría', value: form.category || 'General', inline: true },
      { name: '📝 Campos', value: form.fieldsCount?.toString() || form.fields?.length?.toString() || '0', inline: true },
      { name: '📊 Respuestas', value: form.submissionsCount?.toString() || '0', inline: true },
      { name: '🔒 Requiere Auth', value: form.settings?.requireAuth ? 'Sí' : 'No', inline: true },
      { name: '👤 Anónimo', value: form.settings?.allowAnonymous ? 'Permitido' : 'No', inline: true },
      { name: '📅 Creado', value: new Date(form.createdAt).toLocaleDateString('es-ES'), inline: true }
    )
    .setTimestamp()
    .setFooter({ text: 'LSCSD Bot' });

  if (form.status === 'active') {
    embed.addFields({ name: '✅ Estado', value: 'Activo - Aceptando respuestas', inline: false });
  }

  return embed;
}

export function createStatsEmbed(stats) {
  return new EmbedBuilder()
    .setColor(COLORS.GOLD)
    .setTitle('📊 Estadísticas del Departamento')
    .addFields(
      { name: '👮 Personal Activo', value: stats.activeOfficers?.toString() || '0', inline: true },
      { name: '📝 Reportes del Mes', value: stats.monthlyReports?.toString() || '0', inline: true },
      { name: '🎯 Arrestos', value: stats.arrests?.toString() || '0', inline: true },
      { name: '🚗 Patrullas Activas', value: stats.activePatrols?.toString() || '0', inline: true },
      { name: '📋 Formularios', value: stats.totalForms?.toString() || '0', inline: true },
      { name: '✉️ Solicitudes Pendientes', value: stats.pendingRequests?.toString() || '0', inline: true }
    )
    .setTimestamp()
    .setFooter({ text: 'LSCSD - Estadísticas en tiempo real' });
}

export default {
  createSuccessEmbed,
  createErrorEmbed,
  createInfoEmbed,
  createWarningEmbed,
  createProfileEmbed,
  createFormEmbed,
  createStatsEmbed,
  COLORS,
};
