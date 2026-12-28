import { getJson } from "../lib/http.js";
import { encode } from "../lib/utils.js";
import config from "../config.js";

/* ------------------------------------------------------------------ */
/*  Text → Image                                                     */
/* ------------------------------------------------------------------ */
export async function text2img(prompt) {
  if (!prompt?.trim()) {
    return { error: "Usage: `.text2img <prompt>`" };
  }

  const key = config.apiKeys.firefly;
  if (!key) {
    return {
      error:
        "❌ *API Key not set!*\n\n> Needs `APIKEY_FIREFLY` in `.env`\n> Currently missing, so cannot generate.",
    };
  }

  try {
    const url = `https://firefly.maiku.my.id/api/deepai?apikey=${key}&prompt=${encode(prompt)}`;
    const body = await getJson(url);
    const output = body?.data?.data?.output_url;

    if (!output) {
      return { error: "Failed to generate image (empty response)." };
    }
    return { imageUrl: output, caption: prompt };
  } catch (e) {
    return { error: `Image generation failed: ${e.message}` };
  }
}

/* ------------------------------------------------------------------ */
/*  Image style converters                                            */
/* ------------------------------------------------------------------ */

const STYLE_PROMPTS = {
  toanime: `Transform this image into Studio Ghibli anime style. Make the characters look like they belong in a Ghibli movie with soft colors, detailed backgrounds, expressive eyes, and that signature warm, magical atmosphere. Keep the original composition but apply the distinct Ghibli artistic style with watercolor-like textures and dreamy lighting.`,

  toghibli: `Transform this image into pure Studio Ghibli style illustration with soft lighting and dreamy atmosphere.`,

  tocartoon: `Convert this photo into a vibrant, clean cartoon style illustration.`,

  tochibi: `Turn the subject into a cute chibi character with big eyes and adorable proportions.`,

  tofigure: `Turn this photo into a realistic collectible anime figure / statue photo.`,

  tofigurine: `Transform into a detailed plastic figurine product shot.`,

  toemotebatu: `Turn the face into a stone / rock statue style emoji face.`,

  toblack: `Convert the image into high-quality black and white artistic photography.`,

  toisland: `Place the subject on a beautiful tropical island background.`,

  tojapanese: `Restyle the image into classic Japanese ukiyo-e / traditional art style.`,

  tomanga: `Convert into black-and-white manga panel style with screentones.`,

  tomekah: `Apply a dreamy, soft, aesthetic filter.`,

  tooilpainting: `Turn the image into a classical oil painting with visible brush strokes.`,

  tohijab: `Tastefully add a hijab / modest clothing while keeping the face and identity.`,

  tocermin: `Create a mirror reflection version of the image.`,

  to3d: `Convert the photo into a realistic 3D rendered character / Pixar style.`,
};

export function getStylePrompt(style) {
  return STYLE_PROMPTS[style] || null;
}

export function listStyles() {
  return Object.keys(STYLE_PROMPTS);
}

/**
 * Apply image style.
 * @param {string} style
 * @param {Buffer} imageBuffer
 */
export async function applyStyle(style, imageBuffer) {
  const prompt = STYLE_PROMPTS[style];
  if (!prompt) {
    return { error: `Unknown style: ${style}\nAvailable: ${listStyles().join(", ")}` };
  }
  if (!imageBuffer || !Buffer.isBuffer(imageBuffer)) {
    return { error: "Please reply to / send an image first." };
  }

  // TODO: Plug a real img2img provider here
  return {
    error:
      "🚧 Image-to-image style conversion needs a working provider.\n" +
      "Add your API into providers/image.js → applyStyle()",
  };
}

/* ------------------------------------------------------------------ */
/*  Anime / Banana generators                                         */
/* ------------------------------------------------------------------ */
export async function animeGen(prompt) {
  return text2img(`anime style, high quality, ${prompt}`);
}

export async function bananaGen(prompt) {
  return text2img(`cute banana character, ${prompt}`);
}
