const express = require("express");
const router = express.Router();
const Message = require("../models/Message");
const { generateReply } = require("../replyService");

// GET /api/chat - get all messages
router.get("/", async (req, res) => {
  try {
    const messages = await Message.find();
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/chat - add a message and get reply
router.post("/", async (req, res) => {
  try {
    const { message, botId } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    // Generate reply using service
    const replyData = await generateReply(message, botId);

    // Save message with reply and source
    const userMessage = new Message({
      text: message,
      reply: replyData.reply,
      source: replyData.source,
      botId
    });
    await userMessage.save();

    res.json({ reply: replyData.reply });
  } catch (err) {
    console.error('Error in chat endpoint:', err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
