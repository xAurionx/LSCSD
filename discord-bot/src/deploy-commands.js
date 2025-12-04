import { REST, Routes } from 'discord.js';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { readdirSync } from 'fs';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const commands = [];
const commandsPath = join(__dirname, 'commands');
const commandFiles = readdirSync(commandsPath).filter(file => file.endsWith('.js'));

console.log('📂 Cargando comandos para registro...\n');

for (const file of commandFiles) {
  const filePath = join(commandsPath, file);
  const command = await import(`file://${filePath}`);
  
  if ('data' in command.default && 'execute' in command.default) {
    commands.push(command.default.data.toJSON());
    console.log(`   ✅ ${command.default.data.name}`);
  } else {
    console.log(`   ⚠️  ${file} - Falta 'data' o 'execute'`);
  }
}

const rest = new REST().setToken(process.env.DISCORD_TOKEN);

(async () => {
  try {
    console.log(`\n🔄 Registrando ${commands.length} comandos slash...`);

    // Para desarrollo: registrar en un servidor específico (más rápido)
    if (process.env.DISCORD_GUILD_ID) {
      const data = await rest.put(
        Routes.applicationGuildCommands(process.env.DISCORD_CLIENT_ID, process.env.DISCORD_GUILD_ID),
        { body: commands },
      );
      console.log(`✅ ${data.length} comandos registrados en el servidor de desarrollo!`);
    } else {
      // Para producción: registrar globalmente (tarda hasta 1 hora)
      const data = await rest.put(
        Routes.applicationCommands(process.env.DISCORD_CLIENT_ID),
        { body: commands },
      );
      console.log(`✅ ${data.length} comandos registrados globalmente!`);
    }

    console.log('\n🎉 Comandos desplegados exitosamente!\n');
  } catch (error) {
    console.error('❌ Error al desplegar comandos:', error);
  }
})();
