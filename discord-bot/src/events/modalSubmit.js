import { Events } from 'discord.js';
import { api } from '../config/api.js';
import { createSuccessEmbed, createErrorEmbed } from '../utils/embeds.js';

export default {
  name: Events.InteractionCreate,
  async execute(interaction) {
    if (!interaction.isModalSubmit()) return;

    // Manejar envío de formularios
    if (interaction.customId.startsWith('form-submit-')) {
      const formId = interaction.customId.replace('form-submit-', '');
      
      await interaction.deferReply({ ephemeral: true });

      try {
        // Obtener valores del modal
        const responses = [];
        const fields = interaction.fields.fields;

        fields.forEach((field, fieldId) => {
          const id = fieldId.replace('field-', '');
          responses.push({
            fieldId: id,
            value: field.value
          });
        });

        // Enviar respuesta a la API
        const submissionData = {
          formId: formId,
          isAnonymous: false,
          responses: responses
        };

        await api.forms.submit(submissionData);

        const embed = createSuccessEmbed(
          'Formulario enviado',
          '✅ Tu respuesta ha sido registrada exitosamente.\n\n' +
          'Será revisada por el personal correspondiente.'
        );

        await interaction.editReply({ embeds: [embed] });

        // Enviar notificación al canal de solicitudes si está configurado
        const channelId = process.env.CHANNEL_SOLICITUDES;
        if (channelId) {
          const channel = await interaction.client.channels.fetch(channelId);
          if (channel) {
            await channel.send({
              content: `📋 **Nueva respuesta de formulario**\n` +
                      `👤 Usuario: ${interaction.user.tag}\n` +
                      `📝 Formulario ID: \`${formId}\``
            });
          }
        }

      } catch (error) {
        console.error('Error al enviar formulario:', error);
        
        const embed = createErrorEmbed(
          'Error al enviar formulario',
          'Hubo un problema al procesar tu respuesta. Intenta nuevamente.'
        );
        
        await interaction.editReply({ embeds: [embed] });
      }
    }

    // Manejar menú de selección de formularios
    if (interaction.isStringSelectMenu() && interaction.customId === 'select-form') {
      const formId = interaction.values[0];
      
      await interaction.deferReply({ ephemeral: true });

      try {
        const response = await api.forms.getById(formId);
        const form = response.data;

        const embed = createFormEmbed(form);
        embed.addFields({
          name: '📝 Cómo responder',
          value: `Usa el comando \`/formulario ${formId}\` para responder este formulario.`,
          inline: false
        });

        await interaction.editReply({ embeds: [embed] });

      } catch (error) {
        console.error('Error al obtener formulario:', error);
        
        const embed = createErrorEmbed(
          'Error',
          'No se pudo cargar la información del formulario.'
        );
        
        await interaction.editReply({ embeds: [embed] });
      }
    }
  },
};
