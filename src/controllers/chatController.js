const Chat = require("../models/chatModel")
const {getAIResponse} = require("../services/aiServices")
exports.chatController = async (req, res) => {
  try {
    const { message, userId } = req.body;

    if (!message || !userId) {
      return res.status(400).json({
        error: "Message and userId are required",
      });
    }

    const history = await Chat.find({ userId })
      .sort({ createdAt: -1 })
      .limit(5);

    const formattedHistory = history
      .map((chat) => `User: ${chat.message}\nBot: ${chat.reply}`)
      .reverse()
      .join("\n");

    const response = await getAIResponse(message, formattedHistory);

    // ✅ validate AI response
    if (!response || !response.reply || !response.intent) {
      return res.status(500).json({
        error: "Invalid AI response",
      });
    }

    await Chat.create({
      userId,
      message,
      reply: response.reply,
      intent: response.intent,
    });

    res.json(response);

  } catch (error) {
    console.error("Controller Error:", error);

    res.status(500).json({
      error: "Server error",
    });
  }
};