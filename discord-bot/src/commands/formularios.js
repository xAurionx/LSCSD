import { SlashCommandBuilder, ActionRowBuilder, StringSelectMenuBuilder } from 'discord.js';
import { api } from '../config/api.js';
import { createFormEmbed, createErrorEmbed, createInfoEmbed } from '../utils/embeds.js';

export default {
  data: new SlashCommandBuilder()
    .setName('formularios')
    .setDescription('Ver formularios disponibles')
    .addStringOption(option =>
      option
        .setName('categoria')
        .setDescription('Filtrar por categoría')
        .setRequired(false)
        .addChoices(
          { name: 'Recursos Humanos', value: 'Recursos Humanos' },
          { name: 'Academia', value: 'Academia' },
          { name: 'Operaciones', value: 'Operaciones' },
          { name: 'Administración', value: 'Administración' },
          { name: 'Otros', value: 'Otros' }
        )
    ),

  async execute(interaction) {
    await interaction.deferReply();

    try {
      const category = interaction.options.getString('categoria');
      
      // Obtener formularios activos
      const query = {
        status: 'active',
        ...(category && { category })
      };

      const response = await api.forms.getAll(query);
      const forms = response.data;

      if (!forms || forms.length === 0) {
        const embed = createInfoEmbed(
          '📋 No hay formularios disponibles',
          category 
            ? `No se encontraron formularios en la categoría **${category}**.`
            : 'No hay formularios activos en este momento.'
        );
        return await interaction.editReply({ embeds: [embed] });
      }

      // Mostrar primer formulario
      const firstForm = forms[0];
      const embed = createFormEmbed(firstForm);

      // Agregar instrucciones
      embed.addFields({
        name: '📝 Cómo responder',
        value: `Usa el comando \`/formulario ${firstForm.id}\` para responder este formulario.`,
        inline: false
      });

      // Crear menú de selección si hay más de un formulario
      if (forms.length > 1) {
        const selectMenu = new StringSelectMenuBuilder()
          .setCustomId('select-form')
          .setPlaceholder('Selecciona un formulario')
          .addOptions(
            forms.slice(0, 25).map(form => ({ // Discord limita a 25 opciones
              label: form.title.substring(0, 100),
              description: form.category || 'General',
              value: form.id,
            }))
          );

        const row = new ActionRowBuilder().addComponents(selectMenu);

        embed.setFooter({ 
          text: `Mostrando 1 de ${forms.length} formularios disponibles` 
        });

        await interaction.editReply({ 
          embeds: [embed],
          components: [row]
        });
      } else {
        await interaction.editReply({ embeds: [embed] });
      }

    } catch (error) {
      console.error('Error en comando /formularios:', error);
      
      const embed = createErrorEmbed(
        'Error al obtener formularios',
        'No se pudo conectar con el servidor. Intenta más tarde.'
      );
      
      await interaction.editReply({ embeds: [embed] });
    }
  },
};
