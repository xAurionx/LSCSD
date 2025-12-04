import { Events } from 'discord.js';

export default {
  name: Events.ClientReady,
  once: true,
  execute(client) {
    console.log(`\n✅ Bot listo! Conectado como ${client.user.tag}`);
    console.log(`📊 En ${client.guilds.cache.size} servidor(es)`);
    console.log(`👥 Sirviendo a ${client.guilds.cache.reduce((acc, guild) => acc + guild.memberCount, 0)} usuarios`);
    console.log(`⌚ ${new Date().toLocaleString('es-ES')}\n`);
  },
};
