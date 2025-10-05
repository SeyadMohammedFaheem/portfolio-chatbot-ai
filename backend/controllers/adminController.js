import { parsePDF } from "../services/pdfService.js";
import { crawlWebsiteText } from "../services/webCrawlerService.js";
import { addToKnowledgeBase } from "./chatController.js";
import { chunkText } from "../utils/chunkText.js";

/**
 * Handle admin upload for PDF file and/or website URL
 * Stores chunks in knowledge base for chatbot
 */
export const handleAdminUpload = async (req, res) => {
  try {
    const pdfFile = req.file;      // Multer handles uploaded PDF
    const { website } = req.body;  // Website URL input

    if (!pdfFile && !website) {
      return res
        .status(400)
        .json({ message: "No PDF file or website URL provided" });
    }

    const responseData = {};

    // 1️⃣ Process PDF if uploaded
    if (pdfFile) {
      const pdfText = await parsePDF(pdfFile.path);
      const pdfChunks = chunkText(pdfText);
      pdfChunks.forEach(chunk => addToKnowledgeBase("pdf", chunk));

      responseData.pdf = {
        filename: pdfFile.originalname,
        preview: pdfText.substring(0, 200),
        chunks: pdfChunks.length,
      };
    }

    // 2️⃣ Process website if URL provided
    if (website) {
      const siteText = await crawlWebsiteText(website);
      const siteChunks = chunkText(siteText);
      siteChunks.forEach(chunk => addToKnowledgeBase("website", chunk));

      responseData.website = {
        url: website,
        preview: siteText.substring(0, 200),
        chunks: siteChunks.length,
      };
    }

    res.status(200).json({
      message: "Data processed successfully",
      data: responseData,
    });
  } catch (error) {
    console.error("Admin upload error:", error.message);
    res.status(500).json({ message: error.message || "Error processing upload" });
  }
};
