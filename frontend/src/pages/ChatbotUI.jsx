import React, { useState, useRef, useEffect } from "react";
import ChatMessage from "../components/ChatMessage";
import ChatInput from "../components/ChatInput";
import { sendChatQuery } from "../services/api";

const ChatbotUI = () => {
  const [messages, setMessages] = useState([]);
  const messagesEndRef = useRef(null);

  // Scroll to bottom when messages update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (userMessage) => {
    if (!userMessage) return;

    // Add user message to chat
    setMessages((prev) => [...prev, { message: userMessage, sender: "user" }]);

    try {
      const answer = await sendChatQuery(userMessage);

      // Add bot response
      setMessages((prev) => [...prev, { message: answer, sender: "bot" }]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        { message: "Error connecting to backend.", sender: "bot" },
      ]);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <header className="bg-blue-600 text-white p-4 text-xl font-semibold">
        AI Chatbot
      </header>

      <main className="flex-1 overflow-y-auto p-4">
        {messages.map((msg, index) => (
          <ChatMessage key={index} message={msg.message} sender={msg.sender} />
        ))}
        <div ref={messagesEndRef} />
      </main>

      <footer className="p-2 border-t border-gray-300">
        <ChatInput onSend={handleSend} />
      </footer>
    </div>
  );
};

export default ChatbotUI;
