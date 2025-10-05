import express from "express";
import multer from "multer";
import { handleAdminUpload } from "../controllers/adminController.js";

const router = express.Router();

// Configure Multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // make sure 'uploads' folder exists
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// Single route for PDF upload and/or website URL
router.post("/upload", upload.single("pdf"), handleAdminUpload);

export default router;
