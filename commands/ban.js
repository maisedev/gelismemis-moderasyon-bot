const { PermissionFlagsBits } = require('discord.js');

module.exports = {
    isim: 'ban',
    aciklama: 'Belirtilen kullanıcıyı sunucudan yasaklar',
    async calistir(client, mesaj, args) {
        if (!mesaj.member.permissions.has(PermissionFlagsBits.BanMembers)) {
            return mesaj.reply('senin yedkin uok :(');
        }

        if (!mesaj.guild.members.me.permissions.has(PermissionFlagsBits.BanMembers)) {
            return mesaj.reply('yedkim uok :(');
        }

        const hedefKullanici = mesaj.mentions.users.first();
        if (!hedefKullanici) {
            return mesaj.reply(`Kullanım: ${client.config.prefix}ban @kullanıcı [sebep]`);
        }

        const hedefUye = mesaj.guild.members.cache.get(hedefKullanici.id);
        if (!hedefUye) {
            return mesaj.reply('şunucuda yokk');
        }

        if (hedefUye.id === mesaj.author.id) {
            return mesaj.reply('kendini mi yasaklamaya calistin sen?');
        }

        if (hedefUye.id === client.user.id) {
            return mesaj.reply('beni yasaklama lüçfenn');
        }

        if (hedefUye.roles.highest.position >= mesaj.member.roles.highest.position) {
            return mesaj.reply('yetkiniz ayni yada o senden daha yuksekkk, banlayamiyorummm');
        }

        if (hedefUye.roles.highest.position >= mesaj.guild.members.me.roles.highest.position) {
            return mesaj.reply('adamla yetkilerimiz aynii');
        }

        if (!hedefUye.bannable) {
            return mesaj.reply('yasaklayamadim');
        }

        const sebep = args.slice(1).join(' ') || 'dekmeyi koydum ucdu';

        try {
            await hedefUye.send(`${mesaj.guild.name} sunucusundan yasaklandın!\nSebep: ${sebep}`).catch(() => {});
            await hedefUye.ban({ reason: `${mesaj.author.tag} tarafından: ${sebep}` });
            await mesaj.reply(`${hedefKullanici.tag} başarıyla yasaklandı\nSebep: ${sebep}`);
        } catch (hata) {
            console.error(hata);
            await mesaj.reply('hataa');
        }
    }
};
