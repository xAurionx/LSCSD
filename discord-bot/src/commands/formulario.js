import { SlashCommandBuilder, ModalBuilder, TextInputBuilder, TextInputStyle, ActionRowBuilder } from 'discord.js';
import { api } from '../config/api.js';
import { createSuccessEmbed, createErrorEmbed } from '../utils/embeds.js';

export default {
  data: new SlashCommandBuilder()
    .setName('formulario')
    .setDescription('Responder un formulario específico')
    .addStringOption(option =>
      option
        .setName('id')
        .setDescription('ID del formulario')
        .setRequired(true)
    ),

  async execute(interaction) {
    const formId = interaction.options.getString('id');

    try {
      // Obtener formulario
      const response = await api.forms.getById(formId);
      const form = response.data;

      if (!form) {
        const embed = createErrorEmbed(
          'Formulario no encontrado',
          `No existe un formulario con el ID: \`${formId}\``
        );
        return await interaction.reply({ embeds: [embed], ephemeral: true });
      }

      if (form.status !== 'active') {
        const embed = createErrorEmbed(
          'Formulario no disponible',
          'Este formulario no está aceptando respuestas en este momento.'
        );
        return await interaction.reply({ embeds: [embed], ephemeral: true });
      }

      // Crear modal para el formulario
      const modal = new ModalBuilder()
        .setCustomId(`form-submit-${formId}`)
        .setTitle(form.title.substring(0, 45)); // Discord limita a 45 caracteres

      // Agregar campos al modal (máximo 5 campos por modal en Discord)
      const fields = form.fields.slice(0, 5);
      
      for (const field of fields) {
        const textInput = new TextInputBuilder()
          .setCustomId(`field-${field.id}`)
          .setLabel(field.label.substring(0, 45))
          .setStyle(
            field.type === 'textarea' 
              ? TextInputStyle.Paragraph 
              : TextInputStyle.Short
          )
          .setRequired(field.required || false)
          .setPlaceholder(field.placeholder || '');

        // Agregar validaciones
        if (field.validation?.minLength) {
          textInput.setMinLength(field.validation.minLength);
        }
        if (field.validation?.maxLength) {
          textInput.setMaxLength(field.validation.maxLength);
        }

        const actionRow = new ActionRowBuilder().addComponents(textInput);
        modal.addComponents(actionRow);
      }

      // Mostrar modal
      await interaction.showModal(modal);

      // Nota: El manejo de la respuesta del modal debe hacerse en un evento separado

    } catch (error) {
      console.error('Error en comando /formulario:', error);
      
      const embed = createErrorEmbed(
        'Error al cargar formulario',
        'No se pudo cargar el formulario. Verifica que el ID sea correcto.'
      );
      
      await interaction.reply({ embeds: [embed], ephemeral: true });
    }
  },
};
