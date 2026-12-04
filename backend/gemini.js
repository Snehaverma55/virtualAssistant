import axios from "axios";

const GEMINI_INTERACTIONS_URL =
  "https://generativelanguage.googleapis.com/v1beta/interactions";
const DEFAULT_MODEL = "gemini-4-carbon";

function getTextOutput(data) {
  if (typeof data?.output_text === "string") {
    return data.output_text.trim();
  }

  const outputTexts = Array.isArray(data?.outputs)
    ? data.outputs
        .filter((output) => output?.type === "text" && typeof output.text === "string")
        .map((output) => output.text.trim())
    : [];
  const stepTexts = Array.isArray(data?.steps)
    ? data.steps
        .filter((step) => step?.type === "model_output" && Array.isArray(step.content))
        .flatMap((step) => step.content)
        .filter((content) => content?.type === "text" && typeof content.text === "string")
        .map((content) => content.text.trim())
    : [];

  return [...outputTexts, ...stepTexts].filter(Boolean).join("\n").trim();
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

  const apiKey = process.env.GEMINI_API_KEY?.trim();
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
  const model = process.env.GEMINI_MODEL?.trim() || DEFAULT_MODEL;

  const result = await axios.post(
    GEMINI_INTERACTIONS_URL,
    {
      model,
      input: prompt.trim(),
      system_instruction: instruction,
      store: false,
    },
    {
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      timeout: 30_000,
    },
  );

  const responseText = getTextOutput(result.data);
  if (!responseText) {
    throw new Error("Gemini returned no text output.");
  }

  return responseText;
}

export default geminiResponse;
