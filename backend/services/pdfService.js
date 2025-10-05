import fs from "fs";

/**
 * Parse PDF file and return extracted text
 * @param {string} filePath - Path to the PDF file
 * @returns {Promise<string>} - Extracted text from PDF
 */
export const parsePDF = async (filePath) => {
  try {
    // Dynamically import pdf-parse
    const pdfParseModule = await import("pdf-parse");
    const pdfParse = pdfParseModule.default || pdfParseModule;

    const dataBuffer = fs.readFileSync(filePath);
    const pdfData = await pdfParse(dataBuffer);

    return pdfData.text;
  } catch (error) {
    console.error("Error parsing PDF:", error);
    throw new Error("Failed to parse PDF");
  }
};
