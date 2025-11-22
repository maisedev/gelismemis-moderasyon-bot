const { Client, GatewayIntentBits, Collection } = require('discord.js');
const config = require('./config.js');
const fs = require('fs');
const path = require('path');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildVoiceStates,
        GatewayIntentBits.GuildMembers
    ]
});

client.commands = new Collection();
client.config = config;

const komutKlasoru = path.join(__dirname, 'commands');
const komutDosyalari = fs.readdirSync(komutKlasoru).filter(file => file.endsWith('.js'));

for (const dosya of komutDosyalari) {
    const komut = require(`./commands/${dosya}`);
    client.commands.set(komut.isim, komut);
    console.log(`Komut yüklendi: ${komut.isim}`);
}

const eventKlasoru = path.join(__dirname, 'events');
const eventDosyalari = fs.readdirSync(eventKlasoru).filter(file => file.endsWith('.js'));

for (const dosya of eventDosyalari) {
    const event = require(`./events/${dosya}`);
    if (event.once) {
        client.once(event.isim, (...args) => event.calistir(client, ...args));
    } else {
        client.on(event.isim, (...args) => event.calistir(client, ...args));
    }
    console.log(`Event yüklendi: ${event.isim}`);
}

client.login(config.token);
