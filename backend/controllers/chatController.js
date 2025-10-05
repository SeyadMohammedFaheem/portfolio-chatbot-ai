import { queryHuggingFace } from "../services/hfService.js";

// Temporary in-memory storage of knowledge base
let knowledgeBase = []; // Each item: { source: "pdf/txt/website", text: "..." }

// Function to add text to knowledge base (can be called after admin uploads)
export const addToKnowledgeBase = (source, text) => {
  knowledgeBase.push({ source, text });
};

// Handle user chat queries
export const handleChatQuery = async (req, res) => {
  try {
    const { question } = req.body;
    if (!question) {
      return res.status(400).json({ message: "No question provided" });
    }

    if (knowledgeBase.length === 0) {
      return res.status(400).json({ message: "Knowledge base is empty" });
    }

    // Combine all texts as context (later can use embeddings)
    const context = knowledgeBase.map((k) => k.text).join("\n");

    // Call Hugging Face via hfService.js
    const answer = await queryHuggingFace(question, context);

    res.status(200).json({ answer });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error processing chat query" });
  }
};
