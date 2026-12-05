import axios from "axios";

const DEFAULT_MODEL = "gemini-3.6-flash";
const FALLBACK_MODELS = ["gemini-3.6-flash", "gemini-3.5-flash-lite"];

function getTextOutput(data) {
  const parts = data?.candidates?.[0]?.content?.parts;
  if (!Array.isArray(parts)) return "";

  return parts
    .filter((part) => typeof part?.text === "string")
    .map((part) => part.text.trim())
    .filter(Boolean)
    .join("\n");
}

async function geminiResponse(
  prompt,
  {
    assistantName = "Virtual Assistant",
    userName = "the user",
    systemInstruction,
  } = {},
) {
  if (typeof prompt !== "string" || !prompt.trim()) {
    throw new TypeError("A non-empty prompt is required.");
  }

  const apiKey =
    process.env.GEMINI_API_KEY?.trim() ||
    process.env.GEMINI_API_kEY?.trim();
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured.");
  }

  const normalizedAssistantName =
    typeof assistantName === "string" && assistantName.trim()
      ? assistantName.trim()
      : "Virtual Assistant";
  const normalizedUserName =
    typeof userName === "string" && userName.trim()
      ? userName.trim()
      : "the user";
  const baseInstruction = `You are a helpful virtual assistant named ${normalizedAssistantName}, created for ${normalizedUserName}. Answer clearly and helpfully.`;
  const instruction =
    typeof systemInstruction === "string" && systemInstruction.trim()
      ? `${baseInstruction}\n${systemInstruction.trim()}`
      : baseInstruction;
  const preferredModel = process.env.GEMINI_MODEL?.trim() || DEFAULT_MODEL;
  const models = [
    preferredModel,
    ...FALLBACK_MODELS.filter((model) => model !== preferredModel),
  ];
  let result;

  for (let index = 0; index < models.length; index += 1) {
    const model = models[index];
    try {
      result = await axios.post(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
        {
          systemInstruction: {
            parts: [{ text: instruction }],
          },
          generationConfig: {
            temperature: 0.2,
          },
          contents: [
            {
              role: "user",
              parts: [{ text: prompt.trim() }],
            },
          ],
        },
        {
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey,
          },
          timeout: 30_000,
        },
      );
      break;
    } catch (error) {
      const isTemporaryModelFailure = [429, 503].includes(error?.response?.status);
      if (!isTemporaryModelFailure || index === models.length - 1) throw error;

      console.warn(
        `Gemini model ${model} returned HTTP ${error.response.status}; retrying with ${models[index + 1]}.`,
      );
    }
  }

  const responseText = getTextOutput(result.data);
  if (!responseText) {
    throw new Error("Gemini returned no text output.");
  }

  return responseText;
}

export default geminiResponse;
