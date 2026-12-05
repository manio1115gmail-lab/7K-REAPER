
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
bot.onText(/\/game/, (msg) => {
  const games =
    "🎮 7K-REAPER GAMING LINKS\n\n" +
    "🔥 Free Fire: https://ff.garena.com/\n\n"+
    "🎯 PUBG Mobile: https://www.pubgmobile.com/\n\n" +
    "🚗 GTA: https://www.rockstargames.com/\n\n" +
    "💀 Call of Duty Mobile: https://www.callofduty.com/mobile";

  bot.sendMessage(msg.chat.id, games);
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

bot.onText(/\/anime(?:@\w+)?\s+(.+)/i, async (msg, match) => {
  const animeName = match[1].trim();

  try {
    bot.sendMessage(msg.chat.id, "🔎 Searching anime...");

const response = await fetch(
  `https://api.tenrai.org/v1/anime?q=${encodeURIComponent(animeName)}&limit=1`
);
   
    );
    );

    if (!response.ok) {
      throw new Error("Anime search failed");
    }

    const result = await response.json();
    const anime = result.data[0];

    if (!anime) {
      return bot.sendMessage(msg.chat.id, "❌ Anime not found!");
    }

    const message =
      `☠️ 7K-REAPER ANIME SEARCH\n\n` +
      `🎬 Title: ${anime.title}\n` +
      `⭐ Score: ${anime.score ?? "N/A"}\n` +
      `📺 Episodes: ${anime.episodes ?? "Unknown"}\n` +
      `📌 Status: ${anime.status ?? "Unknown"}\n\n` +
      `📝 Synopsis:\n${(anime.synopsis || "No synopsis available.").slice(0, 700)}\n\n` +
      `🔗 More info: ${anime.url}`;

    bot.sendMessage(msg.chat.id, message);

  } catch (error) {
    bot.sendMessage(msg.chat.id, "❌ Search failed. Try again later.");
    console.error(error);
  }
});

  const spamTracker = new Map();

  bot.on("message", (msg) => {
    if (msg.chat.type === "private") return;
    if (!msg.from || !msg.text) return;
    if (msg.text.startsWith("/")) return;

    const key = `${msg.chat.id}:${msg.from.id}`;
    const now = Date.now();

    const recent = (spamTracker.get(key) || [])
      .filter(time => now - time < 5000);

    recent.push(now);
    spamTracker.set(key, recent);

    if (recent.length === 6) {
      bot.sendMessage(
        msg.chat.id,
        `⚠️ @${msg.from.username || msg.from.first_name}, slow down! You're sending messages too quickly.`
      );
    }
  });

} else {
  console.log("Telegram token is missing!");
}

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("7K-REAPER is running!");
});

 
