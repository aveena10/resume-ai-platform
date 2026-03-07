/**
 * BACKEND - Resume Controller
 * Purpose: Handle resume file processing and send to AI service
 * Functions:
 * - analyzeResume: receives PDF, extracts text, sends to AI service for analysis
 */

const aiService = require('../services/aiService');

/**
 * Analyzes uploaded resume
 * @param {Object} req - Express request object (contains file and other data)
 * @param {Object} res - Express response object (sends response back to frontend)
 */
const analyzeResume = async (req, res) => {
  try {
    // Check if file was uploaded
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    console.log('📄 File received:', req.file.filename);

    // Extract file name for reference
    const fileName = req.file.filename;

    /**
     * PLACEHOLDER: PDF Text Extraction
     * In a real implementation, you would:
     * 1. Use a library like 'pdf-parse' to extract text from PDF
     * 2. Clean and process the extracted text
     * 
     * For now, we'll use mock resume text
     */
    const extractedResumeText = `
      Software Developer with 2 years experience.
      Skills: Python, JavaScript, React, Node.js, SQL, MongoDB, Machine Learning, Data Analysis.
      Experience: Built web applications, worked on ML projects, developed REST APIs.
      Education: B.Tech Computer Science
    `;

    console.log('✅ Resume text extracted (simulated)');

    // Send resume text to AI service for analysis
    // This returns mock data for now (will be replaced with real AI API call later)
    const analysisResult = await aiService.analyzeResume(extractedResumeText);

    // Send results back to frontend
    res.status(200).json({
      success: true,
      message: 'Resume analyzed successfully',
      data: analysisResult,
      fileName: fileName
    });

  } catch (error) {
    console.error('❌ Error in analyzeResume:', error);
    res.status(500).json({ 
      error: 'Error processing resume',
      details: error.message 
    });
  }
};

module.exports = {
  analyzeResume
};