import axios from "axios";

/**
 * Ask a question to Hugging Face QA model with given context
 * @param {string} question - User question
 * @param {string} context - Knowledge base text
 * @returns {Promise<string>} - Answer from Hugging Face
 */
export const queryHuggingFace = async (question, context) => {
  try {
    const HF_API_URL = "https://api-inference.huggingface.co/models/deepset/roberta-base-squad2";
    const HF_API_TOKEN = process.env.HF_API_TOKEN;

    if (!HF_API_TOKEN) throw new Error("Hugging Face API token not set in .env");

    const payload = {
      inputs: {
        question,
        context,
      },
    };

    const response = await axios.post(HF_API_URL, payload, {
      headers: {
        Authorization: `Bearer ${HF_API_TOKEN}`,
        "Content-Type": "application/json",
      },
    });

    // Hugging Face QA model returns { answer: "..." }
    return response.data?.answer || "Sorry, I could not find an answer.";

  } catch (error) {
    console.error("Hugging Face API error:", error.response?.data || error.message);
    throw new Error("Failed to query Hugging Face API");
  }
};
