const { Client } = require('discord.js-selfbot-v13');
const { joinVoiceChannel } = require('@discordjs/voice');

const client = new Client({
    checkUpdate: false,
});

client.on('ready', async () => {
    console.log(`[+] Logged in successfully as: ${client.user.tag}`);

    const guildId = process.env.GUILD_ID;
    const channelId = process.env.CHANNEL_ID;

    if (!guildId || !channelId) {
        console.error('[-] Missing GUILD_ID or CHANNEL_ID in environment variables!');
        return;
    }

    const connectToChannel = async () => {
        try {
            const guild = await client.guilds.fetch(guildId);
            const channel = await guild.channels.fetch(channelId);

            if (channel) {
                joinVoiceChannel({
                    channelId: channel.id,
                    guildId: guild.id,
                    adapterCreator: guild.voiceAdapterCreator,
                    selfDeaf: true,
                    selfMute: true,
                });
                console.log(`[+] Successfully joined voice channel: ${channel.name} 24/7`);
            }
        } catch (error) {
            console.error('[-] Error connecting to voice channel:', error);
        }
    };

    await connectToChannel();

    // Auto-reconnect every 15 minutes if disconnected
    setInterval(connectToChannel, 15 * 60 * 1000);
});

if (!process.env.TOKEN) {
    console.error('[-] TOKEN is missing in environment variables!');
    process.exit(1);
}

client.login(process.env.TOKEN);
