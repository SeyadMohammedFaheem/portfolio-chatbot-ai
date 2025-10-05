// frontend/src/services/api.js

// Base URL of your backend API
const API_BASE_URL = "http://localhost:6000/api"; // must match backend

/**
 * Upload PDF and/or website URL to the backend
 * @param {File|null} pdfFile - PDF file object
 * @param {string|null} website - Website URL
 * @returns {Promise<Object>} - Response data
 */
export const uploadAdminData = async (pdfFile, website) => {
  const formData = new FormData();
  if (pdfFile) formData.append("pdf", pdfFile);
  if (website) formData.append("website", website);

  const res = await fetch(`${API_BASE_URL}/admin/upload`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    const errData = await res.json();
    throw new Error(errData.message || "Upload failed");
  }

  return res.json();
};

/**
 * Send a question to the chatbot backend
 * @param {string} question - User question
 * @returns {Promise<string>} - AI answer
 */
export const sendChatQuery = async (question) => {
  const res = await fetch(`${API_BASE_URL}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question }),
  });

  if (!res.ok) {
    const errData = await res.json();
    throw new Error(errData.message || "Chat query failed");
  }

  const data = await res.json();
  return data.answer;
};
