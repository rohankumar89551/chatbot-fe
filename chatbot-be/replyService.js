const OpenAI = require('openai'); // Assuming installed, else mock
const Lead = require('./models/Lead');

// Initialize OpenAI if API key available
const openai = process.env.OPENAI_API_KEY ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) : null;

async function generateReply(message, botId) {
  const lowerMsg = message.toLowerCase();

  // Check for lead first
  const leadInfo = extractLeadInfo(message);
  if (leadInfo) {
    try {
      const lead = new Lead({ ...leadInfo, message, botId });
      await lead.save();
      return { reply: "Thanks! Our team will contact you shortly.", source: 'lead' };
    } catch (err) {
      console.error('Error saving lead:', err);
      // Continue to other logic
    }
  }

  // FAQ responses
  if (lowerMsg.includes('hi') || lowerMsg.includes('hello')) {
    return { reply: "Hi! 👋 Welcome. How can I help you today?", source: 'faq' };
  }
  if (lowerMsg.includes('price') || lowerMsg.includes('pricing')) {
    return { reply: "Our pricing starts from ₹999/month. Would you like more details?", source: 'faq' };
  }
  if (lowerMsg.includes('service')) {
    return { reply: "We offer web development, chatbot solutions, and automation services.", source: 'faq' };
  }
  if (lowerMsg.includes('contact')) {
    return { reply: "Please share your email or phone number and our team will contact you.", source: 'faq' };
  }

  // AI fallback for unknown queries
  const aiReply = await getAIResponse(message);
  return { reply: aiReply, source: 'ai' };
}

function extractLeadInfo(message) {
  const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/;
  const phoneRegex = /\b\d{10}\b/;

  const emailMatch = message.match(emailRegex);
  const phoneMatch = message.match(phoneRegex);

  if (emailMatch || phoneMatch) {
    return {
      email: emailMatch ? emailMatch[0] : undefined,
      phone: phoneMatch ? phoneMatch[0] : undefined,
    };
  }
  return null;
}

async function getAIResponse(message) {
  if (!openai) {
    // Mock response
    return `This is a mock AI response for: "${message}". Please provide an OpenAI API key for real AI responses.`;
  }

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: message }],
      max_tokens: 150,
    });
    return completion.choices[0].message.content.trim();
  } catch (err) {
    console.error('OpenAI API error:', err);
    return "Sorry, I'm unable to respond right now. Please try again later.";
  }
}

module.exports = { generateReply };