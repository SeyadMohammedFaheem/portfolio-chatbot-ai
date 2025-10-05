import React, { useState } from "react";
import FileUpload from "../components/FileUpload";

const AdminPanel = () => {
  const [uploadedData, setUploadedData] = useState(null);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <header className="bg-blue-600 text-white p-4 text-xl font-semibold">
        Admin Panel
      </header>

      <main className="flex-1 p-6">
        <FileUpload />

        {uploadedData && (
          <div className="mt-6 bg-white p-4 rounded-lg shadow">
            <h2 className="text-lg font-semibold mb-4">Uploaded Data Preview</h2>

            {uploadedData.pdf && (
              <div className="mb-4">
                <strong>PDF:</strong> {uploadedData.pdf.filename} <br />
                Preview: {uploadedData.pdf.preview} <br />
                Chunks: {uploadedData.pdf.chunks}
              </div>
            )}

            {uploadedData.website && (
              <div>
                <strong>Website:</strong> {uploadedData.website.url} <br />
                Preview: {uploadedData.website.preview} <br />
                Chunks: {uploadedData.website.chunks}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminPanel;
