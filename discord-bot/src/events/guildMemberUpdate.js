import { Events } from 'discord.js';
import { syncRankRoles } from '../utils/permissions.js';
import { api } from '../config/api.js';

export default {
  name: Events.GuildMemberUpdate,
  async execute(oldMember, newMember) {
    // Detectar si se asignó un rol de rango
    const addedRoles = newMember.roles.cache.filter(role => !oldMember.roles.cache.has(role.id));
    
    if (addedRoles.size === 0) return;

    try {
      // Buscar usuario en la base de datos
      const response = await api.users.getByDiscordId(newMember.id);
      const user = response.data;

      if (user && user.character) {
        console.log(`🔄 Sincronizando roles para ${newMember.user.tag}`);
        // Sincronizar roles si es necesario
        // Aquí puedes agregar lógica adicional
      }
    } catch (error) {
      // Usuario no encontrado en la BD, ignorar
    }
  },
};
