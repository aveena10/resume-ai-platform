/**
 * BACKEND - Main Server File
 * This is the entry point for the Express server
 * Purpose: Initialize Express app, setup middleware, and define routes
 */

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const resumeRoutes = require('./routes/resumeRoutes');

// Load environment variables from .env file
dotenv.config();

// Initialize Express app
const app = express();

// ============ MIDDLEWARE ============
// Parse incoming JSON requests
app.use(express.json());

// Parse URL-encoded form data
app.use(express.urlencoded({ extended: true }));

// Enable CORS (Cross-Origin Resource Sharing) to allow frontend to communicate with backend
// Frontend runs on localhost:5173, backend on localhost:5000
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

// ============ ROUTES ============
// Health check route - returns simple message to verify backend is running
app.get('/api/test', (req, res) => {
  res.json({ message: 'Backend is running successfully!' });
});

// Resume upload and analysis routes
app.use('/api', resumeRoutes);

// ============ ERROR HANDLING ============
// Simple 404 handler for undefined routes
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// ============ START SERVER ============
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`📝 Resume upload endpoint: POST http://localhost:${PORT}/api/upload`);
  console.log(`🧪 Test endpoint: GET http://localhost:${PORT}/api/test`);
});