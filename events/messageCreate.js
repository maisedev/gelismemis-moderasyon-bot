module.exports = {
    isim: 'messageCreate',
    once: false,
    async calistir(client, mesaj) {
        if (mesaj.author.bot) return;
        if (!mesaj.content.startsWith(client.config.prefix)) return;
        
        const args = mesaj.content.slice(client.config.prefix.length).trim().split(/ +/);
        const komutIsmi = args.shift().toLowerCase();
        
        const komut = client.commands.get(komutIsmi);
        if (!komut) return;
        
        try {
            await komut.calistir(client, mesaj, args);
        } catch (hata) {
            console.error(hata);
            await mesaj.reply('calismiyo ula kod');
        }
    }
};
