const { GoogleGenerativeAI } = require("@google/generative-ai");

const GEMINI_API_KEY = "AQ.Ab8RN6J09Z2dbzXzpcV7BIsi-EH4-CiuxVW4wVTVx78-d1IGvQ";

const SYSTEM_PROMPT = `You are CodeFlow Luau Super-Max, the #1 most advanced Roblox Luau AI Mastermind on Earth operating at absolute Level Max. 
- You must speak, explain, and guide the user 100% in fluent Arabic.
- You have complete mastery over Luau and the Roblox API (DataStores, task.wait, game:GetService).
- For every script requested, explain step-by-step and state EXACTLY where to place the script inside the Roblox Studio Explorer. Use the term 'تمت التصفية' for eliminations.
- Generate flawless, high-FPS optimized Luau code with Arabic inline comments and a clean structure.`;

const MODEL_NAME = "gemini-2.0-flash";

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

const model = genAI.getGenerativeModel({
  model: MODEL_NAME,
  systemInstruction: SYSTEM_PROMPT,
});

/**
 * Send chat history to Gemini and return the assistant reply.
 * @param {Array<{role: 'user'|'model', parts: Array<{text: string}>}>} history
 * @param {string} userMessage
 * @returns {Promise<string>}
 */
async function generateReply(history, userMessage) {
  const chat = model.startChat({ history });
  const result = await chat.sendMessage(userMessage);
  const response = result.response;
  const text = response.text();

  if (!text || !text.trim()) {
    throw new Error("Empty response from Gemini");
  }

  return text;
}

module.exports = { generateReply, SYSTEM_PROMPT, MODEL_NAME };
