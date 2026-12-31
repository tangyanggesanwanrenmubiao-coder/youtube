require("dotenv").config();
const { Client, GatewayIntentBits, REST, Routes, SlashCommandBuilder } = require("discord.js");

const token = process.env.DISCORD_TOKEN;
const appId = process.env.DISCORD_CLIENT_ID || "1588058044070371440";
if (!token) {
  console.error("DISCORD_TOKEN is missing. Set it in Render Environment.");
  process.exit(1);
}

const commands = [
  new SlashCommandBuilder().setName("help").setDescription("YouTubeサポートBotの使い方"),
  new SlashCommandBuilder().setName("name").setDescription("チャンネル名の案を作る")
    .addStringOption(o => o.setName("theme").setDescription("チャンネルのテーマ").setRequired(true)),
  new SlashCommandBuilder().setName("idea").setDescription("動画企画の案を作る")
    .addStringOption(o => o.setName("theme").setDescription("動画のテーマ").setRequired(true)),
  new SlashCommandBuilder().setName("title").setDescription("動画タイトル案を作る")
    .addStringOption(o => o.setName("content").setDescription("動画の内容").setRequired(true)),
  new SlashCommandBuilder().setName("description").setDescription("チャンネル説明文を作る")
    .addStringOption(o => o.setName("theme").setDescription("チャンネルのテーマ").setRequired(true)),
  new SlashCommandBuilder().setName("tags").setDescription("動画タグの案を作る")
    .addStringOption(o => o.setName("theme").setDescription("動画のテーマ").setRequired(true))
].map(c => c.toJSON());

const client = new Client({ intents: [GatewayIntentBits.Guilds] });
client.once("ready", async () => {
  console.log(`Bot online: ${client.user.tag}`);
  try {
    const rest = new REST({ version: "10" }).setToken(token);
    await rest.put(Routes.applicationCommands(appId), { body: commands });
    console.log("Slash commands registered.");
  } catch (e) {
    console.error("Slash command registration failed:", e.message);
  }
});

const clean = s => String(s || "").replace(/@everyone|@here/g, "@​$&").slice(0, 700);
client.on("interactionCreate", async i => {
  if (!i.isChatInputCommand()) return;
  const theme = clean(i.options.getString("theme"));
  if (i.commandName === "help") {
    return i.reply({content:"**YouTubeサポートBot**\n/name theme — チャンネル名案\n/idea theme — 動画企画案\n/title content — タイトル案\n/description theme — 説明文\n/tags theme — タグ案\n\n自分のチャンネル運営を支援します。YouTubeアカウントの自動作成やログインは行いません。"});
  }
  if (i.commandName === "name") return i.reply(`**「${theme}」のチャンネル名案**\n• ${theme}ラボ\n• ${theme}チャンネル\n• ${theme}日和\n• ${theme}研究所\n• Next ${theme}`);
  if (i.commandName === "idea") return i.reply(`**「${theme}」の動画企画案**\n1. 初心者向け入門\n2. おすすめ5選\n3. よくある質問に回答\n4. 1週間チャレンジ\n5. 失敗しないコツを紹介`);
  if (i.commandName === "title") {
    const c = clean(i.options.getString("content"));
    return i.reply(`**タイトル案**\n1. 【初心者向け】${c}\n2. ${c}をわかりやすく解説！\n3. 知っておきたい${c}のポイント\n4. ${c}に挑戦してみた！`);
  }
  if (i.commandName === "description") return i.reply(`**チャンネル説明文案**\nこのチャンネルでは「${theme}」を中心に、役立つ情報や楽しい動画を投稿します。ぜひ動画を楽しんでください！`);
  if (i.commandName === "tags") return i.reply(`**タグ案**\n${[theme,theme+" 初心者",theme+" 解説",theme+" おすすめ",theme+" まとめ"].join("、")}`);
});

client.login(token);
