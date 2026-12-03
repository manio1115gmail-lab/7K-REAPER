
const express = require("express");
const TelegramBot = require("node-telegram-bot-api");

const app = express();

app.get("/", (req, res) => {
  res.send("7K-REAPER Telegram Bot is online! ☠️");
});

const token = process.env.TELEGRAM_BOT_TOKEN;

if (token) {
  const bot = new TelegramBot(token, { polling: true });

  bot.onText(/\/start/, (msg) => {
    bot.sendMessage(msg.chat.id,
      "☠️ Welcome to 7K-REAPER!\n\nYour bot is online."
    );
  });

  bot.onText(/\/ping/, (msg) => {
    bot.sendMessage(msg.chat.id, "🏓 Pong! 7K-REAPER is active.");
  });

  bot.onText(/\/help/, (msg) => {
    bot.sendMessage(msg.chat.id,
      "☠️ 7K-REAPER COMMANDS\n\n" +
      "/start - Start bot\n" +
      "/ping - Check bot status\n" +
      "/help - Show commands\n" +
      "/owner - Owner information\n" +
      "/time - Current time\n" +
      "/joke - Random joke"
    );
  });

  bot.onText(/\/owner/, (msg) => {
    bot.sendMessage(msg.chat.id, "☠️ Owner: 7K-REAPER");
  });

  bot.onText(/\/time/, (msg) => {
    bot.sendMessage(msg.chat.id,
      "🕒 Current time: " +
      new Date().toLocaleString("en-NG", {
        timeZone: "Africa/Lagos"
      })
    );
  });

  bot.onText(/\/joke/, (msg) => {
    const jokes = [
      "Why did the computer get cold? It left its Windows open!",
      "Why was the phone wearing glasses? It lost its contacts!",
      "Why do programmers prefer dark mode? Because light attracts bugs!"
    ];

    const joke = jokes[Math.floor(Math.random() * jokes.length)];
    bot.sendMessage(msg.chat.id, joke);
  });

} else {
  console.log("Telegram token is missing!");
}

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("7K-REAPER is running!");
});

 
