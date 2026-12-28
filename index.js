import express from "express";
import cors from "cors";
import multer from "multer";
import config from "./config.js";
import { findCommand, listAllCommands, commands } from "./commands/registry.js";

const app = express();
const upload = multer({ storage: multer.memoryStorage() });

app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

/* ------------------------------------------------------------------ */
/*  Health & Info                                                     */
/* ------------------------------------------------------------------ */
app.get("/", (req, res) => {
  res.json({
    name: config.name,
    version: config.version,
    status: "online",
    totalCommands: listAllCommands().length,
    port: config.port,
    endpoints: {
      "GET  /": "This info",
      "GET  /menu": "List all AI commands",
      "POST /chat": "Run any AI command",
      "POST /chat/:command": "Run specific command",
    },
  });
});

app.get("/menu", (req, res) => {
  const menu = Object.entries(commands).map(([name, cmd]) => ({
    name,
    aliases: cmd.aliases || [],
    description: cmd.description,
    usage: cmd.usage,
    example: cmd.example || null,
    category: cmd.category,
  }));
  res.json({ total: menu.length, commands: menu });
});

/* ------------------------------------------------------------------ */
/*  Main chat endpoint                                                */
/* ------------------------------------------------------------------ */
/**
 * POST /chat
 * Body (JSON):
 * {
 *   "command": "ai",          // or any command / alias
 *   "text": "Hello",
 *   "sender": "user123"       // optional, for session
 * }
 *
 * Or multipart for image commands:
 * command=toanime
 * image=<file>
 */
app.post("/chat", upload.single("image"), async (req, res) => {
  try {
    const command = (req.body.command || req.query.command || "ai").toLowerCase();
    const text = req.body.text || req.body.message || req.query.text || "";
    const sender = req.body.sender || req.ip || "anonymous";
    const imageBuffer = req.file?.buffer || null;

    const cmd = findCommand(command);
    if (!cmd) {
      return res.status(404).json({
        success: false,
        error: `Unknown command: ${command}`,
        hint: "Use GET /menu to see all available commands",
      });
    }

    const result = await cmd.run({ text, sender, imageBuffer });

    // Normalize response
    if (result.error) {
      return res.json({ success: false, command: cmd.name, ...result });
    }
    if (result.image || result.imageUrl) {
      return res.json({
        success: true,
        command: cmd.name,
        type: "image",
        image: result.image || result.imageUrl,
        caption: result.caption || "",
      });
    }
    return res.json({
      success: true,
      command: cmd.name,
      type: "text",
      text: result.text || "",
    });
  } catch (err) {
    console.error("[Vortex Error]", err);
    res.status(500).json({
      success: false,
      error: err.message || "Internal server error",
    });
  }
});

/* Shortcut: POST /chat/ai  or  /chat/deepseek  etc. */
app.post("/chat/:command", upload.single("image"), async (req, res) => {
  req.body.command = req.params.command;
  // forward to main handler
  return app._router.handle(
    { ...req, url: "/chat", method: "POST" },
    res,
    () => {}
  );
});

/* ------------------------------------------------------------------ */
/*  Simple CLI test mode (when run directly)                         */
/* ------------------------------------------------------------------ */
async function cliDemo() {
  console.log(`
╔══════════════════════════════════════════════╗
║           🌀  VORTEX AI BASE  🌀             ║
║     Full multi-provider AI framework         ║
║     Inspired by oktz-rs AI plugins           ║
╚══════════════════════════════════════════════╝
`);

  console.log(`🚀 Server starting on port ${config.port} ...`);
  console.log(`📋 Total AI commands loaded: ${listAllCommands().length}`);
  console.log(`🌐 http://localhost:${config.port}`);
  console.log(`📖 Menu  → http://localhost:${config.port}/menu`);
  console.log(`💬 Chat  → POST http://localhost:${config.port}/chat`);
  console.log("");
}

/* ------------------------------------------------------------------ */
/*  Start                                                             */
/* ------------------------------------------------------------------ */
app.listen(config.port, () => {
  cliDemo();
});

export default app;
