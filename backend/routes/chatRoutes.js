import express from "express";
import { handleChatQuery } from "../controllers/chatController.js";

const router = express.Router();

// POST route to handle user chat queries
router.post("/", async (req, res) => {
  await handleChatQuery(req, res);
});

export default router;
