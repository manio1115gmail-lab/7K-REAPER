const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("7K-REAPER WhatsApp Bot is online!");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("7K-REAPER is running!");
});
