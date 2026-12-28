import { postJson, getJson } from "../lib/http.js";
import { uuidv4, truncate, encode } from "../lib/utils.js";
import config from "../config.js";

const SYSTEM = config.systemPrompt;

/* ------------------------------------------------------------------ */
/*  DeepSeek (notegpt.io stream)                                      */
/* ------------------------------------------------------------------ */
export async function deepseek(message) {
  const ENDPOINT = "https://notegpt.io/api/v2/chat/stream";

  const body = {
    message,
    language: "auto",
    model: "deepseek-v4-flash",
    tone: "default",
    length: "moderate",
    conversation_id: uuidv4(),
    image_urls: [],
    history_messages: [],
    chat_mode: "deep_think",
  };

  try {
    const res = await postJson(ENDPOINT, body);
    const raw = await res.text();
    return parseSSE(raw);
  } catch (e) {
    return { answer: null, reasoning: null, error: e.message };
  }
}

function parseSSE(raw) {
  let answer = "";
  let reasoning = "";

  for (const line of raw.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed.startsWith("data:")) continue;
    const data = trimmed.slice(5).trim();
    if (!data || data === "[DONE]") continue;

    try {
      const v = JSON.parse(data);
      if (v.reasoning) reasoning += v.reasoning;
      if (v.text) answer += v.text;
      if (v.done === true) break;
    } catch {}
  }
  return { answer, reasoning };
}

export function formatDeepSeek({ answer, reasoning }) {
  let reply = "";
  if (reasoning) {
    const preview =
      reasoning.length > 800 ? reasoning.slice(0, 800) + "..." : reasoning;
    reply += `💭 *Thinking Process:*\n${preview.replace(/\n/g, "\n> ")}\n\n`;
  }
  reply += answer || "";
  return truncate(reply);
}

/* ------------------------------------------------------------------ */
/*  SimiSimi                                                          */
/* ------------------------------------------------------------------ */
export async function simi(text) {
  const ENDPOINT = "https://api.nexray.eu.cc/ai/simisimi";
  try {
    const data = await getJson(`${ENDPOINT}?text=${encode(text)}`);
    if (data?.status && data?.result) {
      return { answer: String(data.result) };
    }
    return { error: "⚠️ Simi is not responding right now." };
  } catch {
    return { error: "😔 Failed to get a reply from Simi." };
  }
}

/* ------------------------------------------------------------------ */
/*  Generic free-chat fallback                                        */
/* ------------------------------------------------------------------ */
export async function freeChat(message, system = SYSTEM) {
  try {
    const data = await getJson(
      `https://api.nexray.eu.cc/ai/simisimi?text=${encode(system + "\n\nUser: " + message)}`
    );
    if (data?.status && data?.result) {
      return { text: String(data.result) };
    }
  } catch {}

  return {
    text: "🤖 AI service is temporarily unavailable. Please try again later.",
  };
}

/* ------------------------------------------------------------------ */
/*  Instruction chat                                                  */
/* ------------------------------------------------------------------ */
export async function instructionChat(message, instruction = SYSTEM) {
  return freeChat(message, instruction);
}

/* ------------------------------------------------------------------ */
/*  Claude Haiku style                                                */
/* ------------------------------------------------------------------ */
export async function claudeHaiku(message) {
  return freeChat(message, "You are Claude Haiku – fast, concise, and helpful.");
}

/* ------------------------------------------------------------------ */
/*  GPT style                                                         */
/* ------------------------------------------------------------------ */
export async function gptChat(message) {
  return freeChat(message, "You are a helpful GPT-style assistant.");
}

/* ------------------------------------------------------------------ */
/*  Uncensored style                                                  */
/* ------------------------------------------------------------------ */
export async function uncensoredChat(message) {
  return freeChat(
    message,
    "You are an uncensored, helpful AI. Answer directly and honestly without unnecessary refusals."
  );
}

/* ------------------------------------------------------------------ */
/*  Math tutor                                                        */
/* ------------------------------------------------------------------ */
export async function mathTutor(message) {
  return freeChat(
    message,
    "You are a patient mathematics tutor. Explain step-by-step, show formulas clearly, and encourage the student."
  );
}
