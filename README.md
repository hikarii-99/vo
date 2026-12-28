# 🌀 Vortex AI Base

Clean multi-provider AI framework.  
All Indonesian personality bots removed. Neutral & ready for use.

---

## Features

### Chat AIs
- `ai` / `gemini` / `vortex` – Smart general assistant
- `deepseek` – DeepSeek V4 with thinking process
- `simi` – Casual Simi chat
- `claudehaiku`, `gpt5`, `qwen3`, `duckai`, `dolphin`, `wormgpt`, `dpsteai`
- `matematika` – Math tutor

### Text → Image
- `text2img`, `text2img2`, `anime-gen`, `bananagen`

### Image Style Converters
- `toanime`, `toghibli`, `tocartoon`, `tochibi`
- `tofigure`, `tofigurine`, `toemotebatu`, `toblack`
- `toisland`, `tojapanese`, `tomanga`, `tomekah`
- `tooilpainting`, `tohijab`, `tocermin`, `to3d`

### Utility
- `aimenu` – List all AI commands

---

## Quick Start

```bash
cd vortex-ai
npm install

cp .env.example .env
# edit PORT if needed (default 3000)

npm start
```

Server runs on **port 3000**.

---

## API

### Menu
```
GET http://localhost:3000/menu
```

### Chat
```bash
curl -X POST http://localhost:3000/chat \
  -H "Content-Type: application/json" \
  -d '{
    "command": "ai",
    "text": "Hello Vortex!"
  }'
```

### Shortcut
```bash
curl -X POST http://localhost:3000/chat/deepseek \
  -H "Content-Type: application/json" \
  -d '{"text": "Explain black holes"}'
```

---

## Environment

| Variable         | Default | Description       |
|------------------|---------|-------------------|
| `PORT`           | 3000    | Server port       |
| `PREFIX`         | .       | Command prefix    |
| `APIKEY_FIREFLY` |         | For text2img      |

---

## WhatsApp Integration Example

```js
import { findCommand } from "./commands/registry.js";

const cmdName = body.split(" ")[0].slice(1);
const text = body.split(" ").slice(1).join(" ");
const cmd = findCommand(cmdName);

if (cmd) {
  const result = await cmd.run({
    text,
    sender,
    imageBuffer: hasMedia ? await downloadMedia() : null,
  });

  if (result.image) {
    // send image
  } else {
    // send text
  }
}
```

---

**Vortex** – Clean AI Base
