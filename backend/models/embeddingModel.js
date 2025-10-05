import axios from "axios";

const HF_API_TOKEN = process.env.HF_API_TOKEN;
const HF_EMBEDDING_MODEL = "sentence-transformers/all-MiniLM-L6-v2"; // example model

if (!HF_API_TOKEN) {
  throw new Error("Hugging Face API token not set in .env");
}

/**
 * Generate embeddings for a single text chunk using Hugging Face
 * @param {string} text - Text to embed
 * @returns {Promise<number[]>} - Embedding vector
 */
export const getEmbedding = async (text) => {
  try {
    const response = await axios.post(
      `https://api-inference.huggingface.co/pipeline/feature-extraction/${HF_EMBEDDING_MODEL}`,
      text,
      {
        headers: {
          Authorization: `Bearer ${HF_API_TOKEN}`,
          "Content-Type": "application/json",
        },
      }
    );

    // Hugging Face returns a 2D array (batch of embeddings); flatten if needed
    const embedding = response.data.flat();
    return embedding;
  } catch (error) {
    console.error("Error generating Hugging Face embedding:", error.response?.data || error.message);
    throw new Error("Failed to generate embedding");
  }
};

/**
 * Generate embeddings for multiple text chunks
 * @param {string[]} chunks - Array of text chunks
 * @returns {Promise<Array<{ text: string, embedding: number[] }>>}
 */
export const getEmbeddingsForChunks = async (chunks) => {
  const results = [];
  for (const chunk of chunks) {
    const embedding = await getEmbedding(chunk);
    results.push({ text: chunk, embedding });
  }
  return results;
};
