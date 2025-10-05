/**
 * Split a long text into smaller chunks for processing.
 * @param {string} text - The long text to split
 * @param {number} chunkSize - Max characters per chunk (default: 1000)
 * @param {number} overlap - Number of overlapping characters between chunks (default: 200)
 * @returns {string[]} - Array of text chunks
 */
export const chunkText = (text, chunkSize = 1000, overlap = 200) => {
  if (!text) return [];

  const chunks = [];
  let start = 0;

  while (start < text.length) {
    let end = start + chunkSize;
    if (end > text.length) end = text.length;

    const chunk = text.slice(start, end);
    chunks.push(chunk);

    start += chunkSize - overlap; // move start forward with overlap
  }

  return chunks;
};
