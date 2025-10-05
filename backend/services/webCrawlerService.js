import axios from "axios";
import * as cheerio from "cheerio"; // ✅ Updated import for ESM

/**
 * Crawl a website and extract visible text content
 * @param {string} url - The website URL to crawl
 * @returns {Promise<string>} - Extracted text
 */
export const crawlWebsiteText = async (url) => {
  try {
    if (!url) throw new Error("No URL provided");

    // Fetch HTML content
    const response = await axios.get(url);
    const html = response.data;

    // Load HTML into cheerio for parsing
    const $ = cheerio.load(html);

    // Extract text from <p>, <h1-h6>, and <li> tags
    const text = $("p, h1, h2, h3, h4, h5, h6, li")
      .map((i, el) => $(el).text())
      .get()
      .join("\n");

    return text;
  } catch (error) {
    console.error("Error crawling website:", error.message);
    throw new Error("Failed to crawl website");
  }
};
