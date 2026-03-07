/**
 * BACKEND - Resume Routes
 * Purpose: Define API endpoints for resume-related operations
 * Endpoints:
 * - POST /upload - receives resume PDF file from frontend
 */

const express = require('express');
const multer = require('multer');
const path = require('path');
const resumeController = require('../controllers/resumeController');

const router = express.Router();

// ============ MULTER CONFIGURATION ============
// Multer is middleware for handling file uploads
// We configure it to:
// 1. Store files in 'backend/uploads' folder
// 2. Only accept PDF files
// 3. Limit file size to 5MB

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // Files will be saved to backend/uploads folder
    cb(null, path.join(__dirname, '../uploads'));
  },
  filename: (req, file, cb) => {
    // Create unique filename: timestamp + original filename
    const uniqueName = Date.now() + '-' + file.originalname;
    cb(null, uniqueName);
  }
});

// File filter - only accept PDF files
const fileFilter = (req, file, cb) => {
  const allowedTypes = /pdf/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (mimetype && extname) {
    return cb(null, true);
  } else {
    return cb(new Error('Only PDF files are allowed'), false);
  }
};

// Create multer instance with configuration
const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

// ============ ROUTES ============

/**
 * POST /upload
 * Receives a resume PDF file from frontend
 * Processes it and returns analysis results
 * 
 * Request body: multipart/form-data with 'resume' field containing PDF file
 * Response: { skills: [...], careers: [...] }
 */
router.post('/upload', upload.single('resume'), resumeController.analyzeResume);

module.exports = router;