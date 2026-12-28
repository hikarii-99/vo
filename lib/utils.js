import { v4 as uuidv4 } from "uuid";

export { uuidv4 };

export function encode(str) {
  return encodeURIComponent(str ?? "");
}

export function truncate(text, max = 4096) {
  if (!text) return "";
  if (text.length <= max) return text;
  return text.slice(0, max) + "\n\n... (truncated)";
}

export function cleanText(text) {
  return (text || "").trim();
}

export function helpCard(title, usage, example, description = "") {
  return (
    `*${title}*\n\n` +
    (description ? `${description}\n\n` : "") +
    `Usage: \`${usage}\`\n` +
    (example ? `Example: \`${example}\`` : "")
  );
}

export function errorCard(msg = "Something went wrong. Please try again later.") {
  return `❌ *Error*\n\n> ${msg}`;
}

export function successReact() {
  return "✅";
}

export function failReact() {
  return "☢";
}
