import { Client, GatewayIntentBits, Collection, Events, ActivityType, Partials } from 'discord.js';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { readdirSync } from 'fs';
import { createApiServer } from './api-server.js';

dotenv.config();

// ESM dirname workaround
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Crear cliente de Discord
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildPresences,
    GatewayIntentBits.DirectMessages,
    GatewayIntentBits.DirectMessageTyping,
  ],
  partials: [Partials.Channel], // Necesario para DMs
});

// Colección de comandos
client.commands = new Collection();

// Cargar comandos
const commandsPath = join(__dirname, 'commands');
const commandFiles = readdirSync(commandsPath).filter(file => file.endsWith('.js'));

console.log('📂 Cargando comandos...');
for (const file of commandFiles) {
  const filePath = join(commandsPath, file);
  const command = await import(`file://${filePath}`);
  
  if ('data' in command.default && 'execute' in command.default) {
    client.commands.set(command.default.data.name, command.default);
    console.log(`   ✅ ${command.default.data.name}`);
  } else {
    console.log(`   ⚠️  ${file} - Falta 'data' o 'execute'`);
  }
}

// Cargar eventos
const eventsPath = join(__dirname, 'events');
const eventFiles = readdirSync(eventsPath).filter(file => file.endsWith('.js'));

console.log('\n📂 Cargando eventos...');
for (const file of eventFiles) {
  const filePath = join(eventsPath, file);
  const event = await import(`file://${filePath}`);
  
  if (event.default.once) {
    client.once(event.default.name, (...args) => event.default.execute(...args));
  } else {
    client.on(event.default.name, (...args) => event.default.execute(...args));
  }
  console.log(`   ✅ ${event.default.name}`);
}

// Evento de inicio
client.once(Events.ClientReady, (c) => {
  console.log(`\n🤖 Bot conectado como ${c.user.tag}`);
  console.log(`📊 Servidores: ${c.guilds.cache.size}`);
  console.log(`👥 Usuarios: ${c.guilds.cache.reduce((a, g) => a + g.memberCount, 0)}`);
  
  // Iniciar servidor HTTP API
  createApiServer(c);
  
  // Establecer estado
  c.user.setPresence({
    activities: [{
      name: 'el orden en San Andreas',
      type: ActivityType.Watching
    }],
    status: 'online',
  });
});

// Manejo de interacciones (comandos slash)
client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  const command = client.commands.get(interaction.commandName);

  if (!command) {
    console.error(`❌ Comando no encontrado: ${interaction.commandName}`);
    return;
  }

  try {
    await command.execute(interaction);
  } catch (error) {
    console.error(`❌ Error ejecutando ${interaction.commandName}:`, error);
    
    const errorMessage = {
      content: '❌ Hubo un error al ejecutar este comando.',
      ephemeral: true
    };

    if (interaction.replied || interaction.deferred) {
      await interaction.followUp(errorMessage);
    } else {
      await interaction.reply(errorMessage);
    }
  }
});

// Manejo de errores
process.on('unhandledRejection', error => {
  console.error('❌ Unhandled promise rejection:', error);
});

process.on('uncaughtException', error => {
  console.error('❌ Uncaught exception:', error);
});

// Iniciar sesión
console.log('\n🚀 Iniciando bot...\n');
client.login(process.env.DISCORD_TOKEN);
