const { ActivityType } = require('discord.js');
const { joinVoiceChannel } = require('@discordjs/voice');

module.exports = {
    isim: 'ready',
    once: true,
    calistir(client) {
        console.log(`bot aciliyoo ${client.user.tag} olarak giriş yapıldı.`);
        
        const durumTipi = {
            'PLAYING': ActivityType.Playing,
            'WATCHING': ActivityType.Watching,
            'LISTENING': ActivityType.Listening,
            'COMPETING': ActivityType.Competing,
            'CUSTOM': ActivityType.Custom

        };
        
        client.user.setPresence({
            activities: [{
                name: client.config.durum.mesaj,
                type: durumTipi[client.config.durum.tip] || ActivityType.Playing
            }],
            status: 'online'
        });
        
        if (client.config.sesKanalId) {
            const kanal = client.channels.cache.get(client.config.sesKanalId);
            if (kanal && kanal.isVoiceBased()) {
                try {
                    joinVoiceChannel({
                        channelId: kanal.id,
                        guildId: kanal.guild.id,
                        adapterCreator: kanal.guild.voiceAdapterCreator
                    });
                    console.log(`Ses kanalına katılındı: ${kanal.name}`);
                } catch (hata) {
                    console.error('Ses kanalına katılırken hata:', hata);
                }
            }
        }
    }
};
