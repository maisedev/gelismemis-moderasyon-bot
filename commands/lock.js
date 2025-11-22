const { PermissionFlagsBits } = require('discord.js');

module.exports = {
    isim: 'lock',
    aciklama: 'Kanalı kilitler ve mesaj gönderilmesini engeller',
    async calistir(client, mesaj, args) {
        if (!mesaj.member.permissions.has(PermissionFlagsBits.ManageChannels)) {
            return mesaj.reply('senin yedkin uok :(');
        }

        if (!mesaj.guild.members.me.permissions.has(PermissionFlagsBits.ManageChannels)) {
            return mesaj.reply('yedkim uok :(');
        }

        const kanal = mesaj.channel;
        const everyoneRolu = mesaj.guild.roles.everyone;

        const mevcutIzinler = kanal.permissionOverwrites.cache.get(everyoneRolu.id);
        if (mevcutIzinler && mevcutIzinler.deny.has(PermissionFlagsBits.SendMessages)) {
            return mesaj.reply('kanal zaten kilitleee');
        }

        try {
            await kanal.permissionOverwrites.edit(everyoneRolu, {
                SendMessages: false
            });

            const sebep = args.join(' ') || 'dekmeyi koydum ucdu';
            await mesaj.reply(`Kanal başarıyla kilitlendi\nSebep: ${sebep}\nKilitleyen: ${mesaj.author.tag}`);
        } catch (hata) {
            console.error(hata);
            await mesaj.reply('hataa');
        }
    }
};
