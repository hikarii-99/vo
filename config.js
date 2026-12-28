import dotenv from "dotenv";
dotenv.config();

export default {
  name: "Vortex",
  version: "1.0.0",
  port: parseInt(process.env.PORT || "3001", 10),
  prefix: process.env.PREFIX || ".",
  lang: process.env.LANG || "en",

  apiKeys: {
    firefly: process.env.APIKEY_FIREFLY || "",
    openai: process.env.APIKEY_OPENAI || "",
    anthropic: process.env.APIKEY_ANTHROPIC || "",
    groq: process.env.APIKEY_GROQ || "",
  },

  // Default system prompt
  systemPrompt: `You are a smart and advanced AI assistant named Vortex.
Use strict markdown formatting:
1. For comparisons or data sets, ALWAYS use markdown tables (starting and ending with '|').
2. For programming code, ALWAYS wrap with markdown code blocks (\`\`\`language ... \`\`\`).
3. Use bold (*text*) for emphasis, or hashtags (#) for titles.
Keep every response well structured and clear.`,
};
