const { Client, GatewayIntentBits } = require("discord.js");
const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent] });

const prefix = "!";

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;

  if (!message.content.startsWith(prefix)) return;

  const args = message.content.slice(prefix.length).trim().split(/ +/);
  const command = args.shift().toLowerCase();

  if (command === "ping") {
    message.reply("🏓 البوت شغال!");
  }
});

client.login(process.env.MTQ5MTIwOTY4ODA2NTUxMTQ2NQ.GBCFvz.ZJ7U-sE3pFoDfioJy0VZy84TxhF3Iaye4sed0g);
