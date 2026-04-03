const config = require("../config/config");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const GEMINI_API_KEY = config.GEMINI_API_KEY;


const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

exports.getAIResponse = async (message,history = "") => {
    
console.log(GEMINI_API_KEY)
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-3-flash-preview",
    });

    const prompt = `
You are a customer support chatbot for an e-commerce app.
Classify the intent and reply to the user.

Possible intents:
- order_status
- refund
- unknown


Conversation history:
${history}


User message: "${message}"

Respond ONLY in JSON format:
{
  "reply": "...",
  "intent": "..."
}
`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    const cleaned = text.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(cleaned);

    return parsed;
  } catch (error) {
    console.error("AI Error:", error);

    return null
  }
};
