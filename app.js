const { Telegraf } = require('telegraf');
require('dotenv').config();

const bot = new Telegraf(process.env.TELEGRAM_BOT_TOKEN);

bot.start((ctx) => {
    ctx.reply('Hi I am a bot 🤖');
});

bot.command('about', (ctx) => {
    ctx.replyWithHTML(
        '<b>PVP Siddhartha Institute Of Technology is committed to academic excellence.</b>'
    );
});

bot.command('location', (ctx) => {
    ctx.replyWithLocation(16.4878, 80.6940);
});

bot.telegram.getMe()
    .then((botInfo) => {
        console.log('Connected as:', botInfo.username);
        return bot.launch();
    })
    .then(() => {
        console.log('Bot is started');
    })
    .catch((err) => {
        console.error('Error:', err);
    });

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));