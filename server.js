const express = require('express');
const TelegramBot = require('node-telegram-bot-api');
const path = require('path');

const app = express();

// ضع توكن البوت هنا
const BOT_TOKEN = '9265058166:AAFmh72jnRhRFiguIwsrlGbJTa6nEkLTyKo';

// معرف القناة
const CHANNEL = '@Zdcsj2';

if (BOT_TOKEN === 'PUT_YOUR_BOT_TOKEN_HERE') {
    throw new Error('ضع توكن البوت أولاً');
}

const bot = new TelegramBot(BOT_TOKEN, { polling: true });

// عرض الموقع
app.use(express.static(__dirname));

// جلب عدد أعضاء القناة
app.get('/api/members', async (req, res) => {
    try {
        const count = await bot.getChatMemberCount(CHANNEL);

        res.json({
            count: count
        });

    } catch (error) {
        console.error('Telegram error:', error.message);
        res.status(500).json({
            error: 'تعذر جلب عدد الأعضاء'
        });
    }
});

// تشغيل السيرفر
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(
