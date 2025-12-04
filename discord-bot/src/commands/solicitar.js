import { SlashCommandBuilder, ModalBuilder, TextInputBuilder, TextInputStyle, ActionRowBuilder } from 'discord.js';
import { createSuccessEmbed } from '../utils/embeds.js';

export default {
  data: new SlashCommandBuilder()
    .setName('solicitar')
    .setDescription('Crear una solicitud oficial')
    .addSubcommand(subcommand =>
      subcommand
        .setName('ascenso')
        .setDescription('Solicitar un ascenso de rango')
    )
    .addSubcommand(subcommand =>
      subcommand
        .setName('vacaciones')
        .setDescription('Solicitar días de vacaciones')
    )
    .addSubcommand(subcommand =>
      subcommand
        .setName('transferencia')
        .setDescription('Solicitar transferencia de división')
    )
    .addSubcommand(subcommand =>
      subcommand
        .setName('licencia')
        .setDescription('Solicitar licencia médica o personal')
    ),

  async execute(interaction) {
    const subcommand = interaction.options.getSubcommand();

    switch (subcommand) {
      case 'ascenso':
        await handleAscenso(interaction);
        break;
      case 'vacaciones':
        await handleVacaciones(interaction);
        break;
      case 'transferencia':
        await handleTransferencia(interaction);
        break;
      case 'licencia':
        await handleLicencia(interaction);
        break;
    }
  },
};

async function handleAscenso(interaction) {
  const modal = new ModalBuilder()
    .setCustomId('solicitud-ascenso')
    .setTitle('Solicitud de Ascenso');

  const rangoActual = new TextInputBuilder()
    .setCustomId('rango-actual')
    .setLabel('Rango Actual')
    .setStyle(TextInputStyle.Short)
    .setRequired(true)
    .setPlaceholder('Ej: Oficial');

  const rangoDeseado = new TextInputBuilder()
    .setCustomId('rango-deseado')
    .setLabel('Rango Deseado')
    .setStyle(TextInputStyle.Short)
    .setRequired(true)
    .setPlaceholder('Ej: Cabo');

  const tiempoServicio = new TextInputBuilder()
    .setCustomId('tiempo-servicio')
    .setLabel('Tiempo de Servicio (en meses)')
    .setStyle(TextInputStyle.Short)
    .setRequired(true)
    .setPlaceholder('Ej: 12');

  const motivo = new TextInputBuilder()
    .setCustomId('motivo')
    .setLabel('Motivo del ascenso')
    .setStyle(TextInputStyle.Paragraph)
    .setRequired(true)
    .setPlaceholder('Explica por qué mereces este ascenso...')
    .setMaxLength(1000);

  const logros = new TextInputBuilder()
    .setCustomId('logros')
    .setLabel('Logros destacados')
    .setStyle(TextInputStyle.Paragraph)
    .setRequired(false)
    .setPlaceholder('Menciona tus logros más importantes...')
    .setMaxLength(500);

  modal.addComponents(
    new ActionRowBuilder().addComponents(rangoActual),
    new ActionRowBuilder().addComponents(rangoDeseado),
    new ActionRowBuilder().addComponents(tiempoServicio),
    new ActionRowBuilder().addComponents(motivo),
    new ActionRowBuilder().addComponents(logros)
  );

  await interaction.showModal(modal);
}

async function handleVacaciones(interaction) {
  const modal = new ModalBuilder()
    .setCustomId('solicitud-vacaciones')
    .setTitle('Solicitud de Vacaciones');

  const fechaInicio = new TextInputBuilder()
    .setCustomId('fecha-inicio')
    .setLabel('Fecha de Inicio (DD/MM/YYYY)')
    .setStyle(TextInputStyle.Short)
    .setRequired(true)
    .setPlaceholder('Ej: 15/12/2025');

  const fechaFin = new TextInputBuilder()
    .setCustomId('fecha-fin')
    .setLabel('Fecha de Fin (DD/MM/YYYY)')
    .setStyle(TextInputStyle.Short)
    .setRequired(true)
    .setPlaceholder('Ej: 22/12/2025');

  const diasTotal = new TextInputBuilder()
    .setCustomId('dias-total')
    .setLabel('Total de días')
    .setStyle(TextInputStyle.Short)
    .setRequired(true)
    .setPlaceholder('Ej: 7');

  const motivo = new TextInputBuilder()
    .setCustomId('motivo')
    .setLabel('Motivo')
    .setStyle(TextInputStyle.Paragraph)
    .setRequired(true)
    .setPlaceholder('Razón de las vacaciones...')
    .setMaxLength(500);

  modal.addComponents(
    new ActionRowBuilder().addComponents(fechaInicio),
    new ActionRowBuilder().addComponents(fechaFin),
    new ActionRowBuilder().addComponents(diasTotal),
    new ActionRowBuilder().addComponents(motivo)
  );

  await interaction.showModal(modal);
}

async function handleTransferencia(interaction) {
  const modal = new ModalBuilder()
    .setCustomId('solicitud-transferencia')
    .setTitle('Solicitud de Transferencia');

  const divisionActual = new TextInputBuilder()
    .setCustomId('division-actual')
    .setLabel('División Actual')
    .setStyle(TextInputStyle.Short)
    .setRequired(true)
    .setPlaceholder('Ej: Patrulla');

  const divisionDeseada = new TextInputBuilder()
    .setCustomId('division-deseada')
    .setLabel('División Deseada')
    .setStyle(TextInputStyle.Short)
    .setRequired(true)
    .setPlaceholder('Ej: Detectives');

  const motivo = new TextInputBuilder()
    .setCustomId('motivo')
    .setLabel('Motivo de la transferencia')
    .setStyle(TextInputStyle.Paragraph)
    .setRequired(true)
    .setPlaceholder('¿Por qué deseas esta transferencia?')
    .setMaxLength(1000);

  const experiencia = new TextInputBuilder()
    .setCustomId('experiencia')
    .setLabel('Experiencia relevante')
    .setStyle(TextInputStyle.Paragraph)
    .setRequired(false)
    .setPlaceholder('Menciona experiencia relacionada con la división...')
    .setMaxLength(500);

  modal.addComponents(
    new ActionRowBuilder().addComponents(divisionActual),
    new ActionRowBuilder().addComponents(divisionDeseada),
    new ActionRowBuilder().addComponents(motivo),
    new ActionRowBuilder().addComponents(experiencia)
  );

  await interaction.showModal(modal);
}

async function handleLicencia(interaction) {
  const modal = new ModalBuilder()
    .setCustomId('solicitud-licencia')
    .setTitle('Solicitud de Licencia');

  const tipo = new TextInputBuilder()
    .setCustomId('tipo')
    .setLabel('Tipo de Licencia')
    .setStyle(TextInputStyle.Short)
    .setRequired(true)
    .setPlaceholder('Ej: Médica / Personal / Familiar');

  const fechaInicio = new TextInputBuilder()
    .setCustomId('fecha-inicio')
    .setLabel('Fecha de Inicio (DD/MM/YYYY)')
    .setStyle(TextInputStyle.Short)
    .setRequired(true)
    .setPlaceholder('Ej: 10/12/2025');

  const duracion = new TextInputBuilder()
    .setCustomId('duracion')
    .setLabel('Duración (en días)')
    .setStyle(TextInputStyle.Short)
    .setRequired(true)
    .setPlaceholder('Ej: 5');

  const motivo = new TextInputBuilder()
    .setCustomId('motivo')
    .setLabel('Motivo detallado')
    .setStyle(TextInputStyle.Paragraph)
    .setRequired(true)
    .setPlaceholder('Explica la razón de tu licencia...')
    .setMaxLength(1000);

  modal.addComponents(
    new ActionRowBuilder().addComponents(tipo),
    new ActionRowBuilder().addComponents(fechaInicio),
    new ActionRowBuilder().addComponents(duracion),
    new ActionRowBuilder().addComponents(motivo)
  );

  await interaction.showModal(modal);
}
