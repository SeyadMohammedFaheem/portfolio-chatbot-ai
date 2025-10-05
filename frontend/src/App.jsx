import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import ChatbotUI from "./pages/ChatbotUI";
import AdminPanel from "./pages/AdminPanel";

const App = () => {
  return (
    <Router>
      <Routes>
        {/* Default route redirects to chatbot */}
        <Route path="/" element={<Navigate to="/chat" replace />} />

        {/* Chatbot UI */}
        <Route path="/chat" element={<ChatbotUI />} />

        {/* Admin Panel */}
        <Route path="/admin" element={<AdminPanel />} />

        {/* Catch-all route for invalid URLs */}
        <Route path="*" element={<div className="p-6 text-center">Page Not Found</div>} />
      </Routes>
    </Router>
  );
};

export default App;
