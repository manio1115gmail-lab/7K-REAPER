
const express = require("express");
const TelegramBot = require("node-telegram-bot-api");

const app = express();
app.get("/", (req, res) => {
  res.send("7K-REAPER Telegram Bot is online!");
});

const token = process.env.TELEGRAM_BOT_TOKEN;

if (!token) {
  console.error("Missing TELEGRAM_BOT_TOKEN");
} else {
  const bot = new TelegramBot(token, { polling: true });

  bot.onText(/\/start/, (msg) => {
    bot.sendMessage(
      msg.chat.id,
      "Welcome to 7K-REAPER! ☠️\nYour bot is now online."
    );
  });

  bot.on("message", (msg) => {
    if (msg.text && !msg.text.startsWith("/")) {
      bot.sendMessage(msg.chat.id, "7K-REAPER received: " + msg.text);
    }
  });
}

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("7K-REAPER is running!");
});
 
