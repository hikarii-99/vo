import * as chat from "../providers/chat.js";
import * as image from "../providers/image.js";
import config from "../config.js";
import { helpCard, errorCard } from "../lib/utils.js";

function makeHelp(name, desc, usage, example) {
  return helpCard(`${config.name} • ${name}`, usage, example, desc);
}

/* ================================================================== */
/*  COMMAND REGISTRY – Clean AI models only                           */
/* ================================================================== */

export const commands = {
  /* -------------------- CORE CHAT -------------------- */
  ai: {
    aliases: ["gemini", "ai4chat", "vortex"],
    category: "ai",
    description: "Smart AI chat (tables, code, markdown)",
    usage: ".ai <question>",
    example: ".ai make a comparison table of vue and react",
    cooldown: 5,
    async run({ text }) {
      if (!text.trim()) {
        return { text: makeHelp("ai", this.description, this.usage, this.example) };
      }
      const result = await chat.instructionChat(text, config.systemPrompt);
      return { text: result.text || "No response." };
    },
  },

  deepseek: {
    aliases: ["ds", "dsv4", "deepthink"],
    category: "ai",
    description: "DeepSeek V4 with thinking / reasoning",
    usage: ".deepseek <question>",
    example: ".deepseek Explain black holes",
    cooldown: 10,
    async run({ text }) {
      if (!text.trim()) {
        return { text: makeHelp("deepseek", this.description, this.usage, this.example) };
      }
      const res = await chat.deepseek(text);
      if (res.error || (!res.answer && !res.reasoning)) {
        return { text: errorCard("DeepSeek failed to respond.") };
      }
      return { text: chat.formatDeepSeek(res) };
    },
  },

  simi: {
    aliases: ["simisimi"],
    category: "ai",
    description: "Casual chat with Simi",
    usage: ".simi <message>",
    example: ".simi Hello Simi!",
    cooldown: 3,
    async run({ text }) {
      if (!text.trim()) {
        return { text: "❌ What do you want to say to Simi?\n\nExample: `.simi Hello Simi!`" };
      }
      const res = await chat.simi(text);
      if (res.error) return { text: res.error };
      return { text: res.answer };
    },
  },

  /* -------------------- OTHER CHAT MODELS -------------------- */
  claudehaiku: {
    aliases: ["claude", "haiku"],
    category: "ai",
    description: "Claude Haiku style (fast & concise)",
    usage: ".claudehaiku <question>",
    example: ".claudehaiku Summarize this",
    async run({ text }) {
      if (!text.trim()) {
        return { text: makeHelp("claudehaiku", this.description, this.usage, this.example) };
      }
      const res = await chat.claudeHaiku(text);
      return { text: res.text || "No response." };
    },
  },

  gpt5: {
    aliases: ["gpt", "chatgpt"],
    category: "ai",
    description: "GPT-style assistant",
    usage: ".gpt5 <question>",
    example: ".gpt5 Write a short poem",
    async run({ text }) {
      if (!text.trim()) {
        return { text: makeHelp("gpt5", this.description, this.usage, this.example) };
      }
      const res = await chat.gptChat(text);
      return { text: res.text || "No response." };
    },
  },

  qwen3: {
    aliases: ["qwen"],
    category: "ai",
    description: "Qwen3 style chat",
    usage: ".qwen3 <question>",
    example: ".qwen3 Hello",
    async run({ text }) {
      if (!text.trim()) {
        return { text: makeHelp("qwen3", this.description, this.usage, this.example) };
      }
      const res = await chat.instructionChat(text);
      return { text: res.text || "No response." };
    },
  },

  dolphin: {
    aliases: [],
    category: "ai",
    description: "Dolphin uncensored-style chat",
    usage: ".dolphin <question>",
    example: ".dolphin Tell me a story",
    async run({ text }) {
      if (!text.trim()) {
        return { text: makeHelp("dolphin", this.description, this.usage, this.example) };
      }
      const res = await chat.uncensoredChat(text);
      return { text: res.text || "No response." };
    },
  },

  duckai: {
    aliases: ["duck"],
    category: "ai",
    description: "DuckAI style",
    usage: ".duckai <question>",
    example: ".duckai What is AI?",
    async run({ text }) {
      if (!text.trim()) {
        return { text: makeHelp("duckai", this.description, this.usage, this.example) };
      }
      const res = await chat.instructionChat(text);
      return { text: res.text || "No response." };
    },
  },

  wormgpt: {
    aliases: ["worm"],
    category: "ai",
    description: "WormGPT style",
    usage: ".wormgpt <question>",
    example: ".wormgpt Hello",
    async run({ text }) {
      if (!text.trim()) {
        return { text: makeHelp("wormgpt", this.description, this.usage, this.example) };
      }
      const res = await chat.uncensoredChat(text);
      return { text: res.text || "No response." };
    },
  },

  dpsteai: {
    aliases: ["dpste"],
    category: "ai",
    description: "DPSTE AI chat",
    usage: ".dpsteai <question>",
    example: ".dpsteai Hello",
    async run({ text }) {
      if (!text.trim()) {
        return { text: makeHelp("dpsteai", this.description, this.usage, this.example) };
      }
      const res = await chat.instructionChat(text);
      return { text: res.text || "No response." };
    },
  },

  matematika: {
    aliases: ["math", "mtk"],
    category: "ai",
    description: "Mathematics tutor",
    usage: ".matematika <question>",
    example: ".matematika Solve 2x + 5 = 15",
    async run({ text }) {
      if (!text.trim()) {
        return { text: makeHelp("matematika", this.description, this.usage, this.example) };
      }
      const res = await chat.mathTutor(text);
      return { text: res.text || "No response." };
    },
  },

  /* -------------------- TEXT → IMAGE -------------------- */
  text2img: {
    aliases: ["t2i", "txt2img"],
    category: "ai",
    description: "Generate image from text",
    usage: ".text2img <prompt>",
    example: ".text2img a cute cat wearing sunglasses",
    cooldown: 5,
    async run({ text }) {
      const res = await image.text2img(text);
      if (res.error) return { text: res.error };
      return { image: res.imageUrl, caption: res.caption };
    },
  },

  text2img2: {
    aliases: ["t2i2"],
    category: "ai",
    description: "Generate image from text (alternative)",
    usage: ".text2img2 <prompt>",
    example: ".text2img2 beautiful landscape",
    async run({ text }) {
      return commands.text2img.run({ text });
    },
  },

  "anime-gen": {
    aliases: ["animegen"],
    category: "ai",
    description: "Generate anime style image from text",
    usage: ".anime-gen <prompt>",
    example: ".anime-gen girl with blue hair",
    async run({ text }) {
      if (!text.trim()) {
        return { text: makeHelp("anime-gen", this.description, this.usage, this.example) };
      }
      const res = await image.animeGen(text);
      if (res.error) return { text: res.error };
      return { image: res.imageUrl, caption: res.caption };
    },
  },

  bananagen: {
    aliases: ["banana"],
    category: "ai",
    description: "Banana character image generator",
    usage: ".bananagen <prompt>",
    example: ".bananagen banana superhero",
    async run({ text }) {
      if (!text.trim()) {
        return { text: makeHelp("bananagen", this.description, this.usage, this.example) };
      }
      const res = await image.bananaGen(text);
      if (res.error) return { text: res.error };
      return { image: res.imageUrl, caption: res.caption };
    },
  },

  /* -------------------- IMAGE STYLE CONVERTERS -------------------- */
  toanime: {
    aliases: ["anime", "animefy"],
    category: "ai",
    description: "Turn photo into anime / Ghibli style",
    usage: ".toanime (reply to image)",
    example: ".toanime",
    cooldown: 60,
    async run({ imageBuffer }) {
      return image.applyStyle("toanime", imageBuffer);
    },
  },

  toghibli: {
    aliases: ["ghibli"],
    category: "ai",
    description: "Studio Ghibli style",
    usage: ".toghibli (reply to image)",
    async run({ imageBuffer }) {
      return image.applyStyle("toghibli", imageBuffer);
    },
  },

  tocartoon: {
    aliases: ["cartoon"],
    category: "ai",
    description: "Cartoon style",
    usage: ".tocartoon (reply to image)",
    async run({ imageBuffer }) {
      return image.applyStyle("tocartoon", imageBuffer);
    },
  },

  tochibi: {
    aliases: ["chibi"],
    category: "ai",
    description: "Chibi style",
    usage: ".tochibi (reply to image)",
    async run({ imageBuffer }) {
      return image.applyStyle("tochibi", imageBuffer);
    },
  },

  tofigure: {
    aliases: ["figure"],
    category: "ai",
    description: "Anime figure style",
    usage: ".tofigure (reply to image)",
    async run({ imageBuffer }) {
      return image.applyStyle("tofigure", imageBuffer);
    },
  },

  tofigurine: {
    aliases: ["figurine"],
    category: "ai",
    description: "Figurine product shot style",
    usage: ".tofigurine (reply to image)",
    async run({ imageBuffer }) {
      return image.applyStyle("tofigurine", imageBuffer);
    },
  },

  toemotebatu: {
    aliases: ["emotebatu"],
    category: "ai",
    description: "Stone emoji face style",
    usage: ".toemotebatu (reply to image)",
    async run({ imageBuffer }) {
      return image.applyStyle("toemotebatu", imageBuffer);
    },
  },

  toblack: {
    aliases: ["bw", "blackwhite"],
    category: "ai",
    description: "Black & white artistic style",
    usage: ".toblack (reply to image)",
    async run({ imageBuffer }) {
      return image.applyStyle("toblack", imageBuffer);
    },
  },

  toisland: {
    aliases: ["island"],
    category: "ai",
    description: "Tropical island background",
    usage: ".toisland (reply to image)",
    async run({ imageBuffer }) {
      return image.applyStyle("toisland", imageBuffer);
    },
  },

  tojapanese: {
    aliases: ["japanese", "ukiyoe"],
    category: "ai",
    description: "Japanese traditional art style",
    usage: ".tojapanese (reply to image)",
    async run({ imageBuffer }) {
      return image.applyStyle("tojapanese", imageBuffer);
    },
  },

  tomanga: {
    aliases: ["manga"],
    category: "ai",
    description: "Manga panel style",
    usage: ".tomanga (reply to image)",
    async run({ imageBuffer }) {
      return image.applyStyle("tomanga", imageBuffer);
    },
  },

  tomekah: {
    aliases: ["meka"],
    category: "ai",
    description: "Soft aesthetic style",
    usage: ".tomekah (reply to image)",
    async run({ imageBuffer }) {
      return image.applyStyle("tomekah", imageBuffer);
    },
  },

  tooilpainting: {
    aliases: ["oil", "painting"],
    category: "ai",
    description: "Oil painting style",
    usage: ".tooilpainting (reply to image)",
    async run({ imageBuffer }) {
      return image.applyStyle("tooilpainting", imageBuffer);
    },
  },

  tohijab: {
    aliases: ["hijab"],
    category: "ai",
    description: "Add hijab modestly",
    usage: ".tohijab (reply to image)",
    async run({ imageBuffer }) {
      return image.applyStyle("tohijab", imageBuffer);
    },
  },

  tocermin: {
    aliases: ["mirror", "cermin"],
    category: "ai",
    description: "Mirror reflection style",
    usage: ".tocermin (reply to image)",
    async run({ imageBuffer }) {
      return image.applyStyle("tocermin", imageBuffer);
    },
  },

  to3d: {
    aliases: ["3d"],
    category: "ai",
    description: "3D / Pixar style",
    usage: ".to3d (reply to image)",
    async run({ imageBuffer }) {
      return image.applyStyle("to3d", imageBuffer);
    },
  },

  /* -------------------- MENU -------------------- */
  aimenu: {
    aliases: ["aimenu", "ailist", "aimodels"],
    category: "ai",
    description: "List all available AI commands",
    usage: ".aimenu",
    async run() {
      const lines = Object.entries(commands)
        .filter(([k]) => k !== "aimenu")
        .map(([name, cmd]) => {
          const aliases = cmd.aliases?.length ? ` (${cmd.aliases.join(", ")})` : "";
          return `• *.${name}*${aliases}\n  ${cmd.description}`;
        });
      return {
        text:
          `*🤖 ${config.name} AI Menu*\n` +
          `Total models: ${lines.length}\n\n` +
          lines.join("\n\n"),
      };
    },
  },
};

/* ================================================================== */
/*  Finder                                                            */
/* ================================================================== */
export function findCommand(name) {
  if (!name) return null;
  name = name.toLowerCase().replace(/^\./, "");
  if (commands[name]) return { name, ...commands[name] };
  for (const [key, cmd] of Object.entries(commands)) {
    if (cmd.aliases?.includes(name)) {
      return { name: key, ...cmd };
    }
  }
  return null;
}

export function listAllCommands() {
  return Object.keys(commands);
}
