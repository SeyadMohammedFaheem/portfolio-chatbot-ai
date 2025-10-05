import React, { useState } from "react";
import { uploadAdminData } from "../services/api";

const FileUpload = () => {
  const [pdfFile, setPdfFile] = useState(null);
  const [website, setWebsite] = useState("");
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!pdfFile && !website.trim()) {
      alert("Please provide a PDF file or a website URL.");
      return;
    }

    setLoading(true);
    try {
      const data = await uploadAdminData(pdfFile, website);
      setPreview(data.data);
      alert("Upload successful!");
      setPdfFile(null);
      setWebsite("");
    } catch (err) {
      console.error(err);
      alert(err.message || "Upload failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-4 bg-white rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-4">Upload PDF or Website</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 font-medium">Select PDF File</label>
          <input
            type="file"
            accept="application/pdf"
            onChange={(e) => setPdfFile(e.target.files[0])}
            className="border p-2 rounded w-full"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Website URL</label>
          <input
            type="url"
            placeholder="https://example.com"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            className="border p-2 rounded w-full"
          />
        </div>

        <button
          type="submit"
          className={`w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors ${
            loading ? "opacity-50 cursor-not-allowed" : ""
          }`}
          disabled={loading}
        >
          {loading ? "Uploading..." : "Upload"}
        </button>
      </form>

      {preview && (
        <div className="mt-4 p-3 bg-gray-100 rounded">
          <h3 className="font-semibold">Preview:</h3>
          {preview.pdf && (
            <div className="mb-2">
              <strong>PDF:</strong> {preview.pdf.filename} — first 200 chars:{" "}
              {preview.pdf.preview} ({preview.pdf.chunks} chunks)
            </div>
          )}
          {preview.website && (
            <div>
              <strong>Website:</strong> {preview.website.url} — first 200 chars:{" "}
              {preview.website.preview} ({preview.website.chunks} chunks)
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default FileUpload;
