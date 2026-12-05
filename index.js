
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
const roasts = [
  "Your brain is still buffering 😭",
  "Even Google can't find your common sense.",
  "You're the reason instructions have pictures.",
  "Your Wi-Fi has a stronger connection than your brain.",
  "You're running on 1% intelligence and no charger.",
  "Even your shadow leaves you on read.",
  "You're built like a software update nobody asked for."
];

bot.onText(/\/roast(?:\s+(@[A-Za-z0-9_]+))?(?=\s|$)/, (msg, match) => {
  const target = match[1] || "You";
  const roast = roasts[Math.floor(Math.random() * roasts.length)];
  bot.sendMessage(msg.chat.id, `${target}, ${roast}`);
});
bot.onText(/\/roastme/, (msg) => {
  const roast = roasts[Math.floor(Math.random() * roasts.length)];
  bot.sendMessage(msg.chat.id, `You asked for it 😭: ${roast}`);
});
bot.onText(/\/sensi(?:\s+(.+))?/i, (msg, match) => {
  const details = match[1] || "Redmi 13C Free Fire";
  const parts = details.trim().split(/\s+/);

  const game = /max/i.test(details)
    ? "Free Fire MAX"
    : "Free Fire";

  const phone = details
    .replace(/free\s*fire\s*max|free\s*fire|max/ig, "")
    .trim() || "Redmi 13C";

  const settings = [
    ["General", 180],
    ["Red Dot", 170],
    ["2x Scope", 160],
    ["4x Scope", 150],
    ["Sniper Scope", 90],
    ["Free Look", 140]
  ];

  const result = settings
    .map(([name, value]) => `${name}: ${value}`)
    .join("\n");

  bot.sendMessage(
    msg.chat.id,
    `🎯 SENSITIVITY GENERATOR\n\n📱 Phone: ${phone}\n🎮 Game: ${game}\n\n${result}\n\nThese are starting values. Test and adjust them on your device!`
  );
});
} else {
  console.log("Telegram token is missing!");
}



const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("7K-REAPER is running!");
});

 
