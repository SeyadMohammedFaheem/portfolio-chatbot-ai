import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import fs from "fs";

// Import routes
import adminRoutes from "./routes/adminRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";

// Load environment variables
dotenv.config();

// Create uploads folder if it doesn't exist
const uploadsDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
}

// Initialize Express app
const app = express();

// Middlewares
app.use(cors()); // Allow frontend requests
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(uploadsDir)); // serve uploaded files

// Routes
app.use("/api/admin", adminRoutes);
app.use("/api/chat", chatRoutes);

// Health check route
app.get("/", (req, res) => {
  res.send("AI Chatbot backend is running!");
});

// Start server
const PORT = process.env.PORT || 6000; // was 5000
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
