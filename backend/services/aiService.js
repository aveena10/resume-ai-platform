/**
 * BACKEND - AI Service
 * Purpose: Handle communication with external AI APIs
 * Contains placeholder functions that will be replaced with real API calls
 * 
 * Later, you can integrate with:
 * - OpenAI API (GPT-4)
 * - Hugging Face API
 * - Google Cloud AI
 * - AWS Textract + AI services
 */

const axios = require('axios');

/**
 * Analyzes resume text and extracts skills + career recommendations
 * @param {String} resumeText - Extracted text from resume PDF
 * @returns {Object} - { skills: [...], careers: [...] }
 * 
 * PLACEHOLDER LOGIC:
 * Currently returns mock data.
 * In production, this will:
 * 1. Call external AI API (e.g., OpenAI, Hugging Face)
 * 2. Send resumeText to AI for analysis
 * 3. Parse AI response and extract skills and career recommendations
 */
const analyzeResume = async (resumeText) => {
  try {
    console.log('🤖 Analyzing resume with AI service...');

    // ============ PLACEHOLDER: Mock AI Response ============
    // Remove this section when integrating with real AI API

    const mockResponse = {
      skills: [
        'Python',
        'JavaScript',
        'React',
        'Node.js',
        'SQL',
        'MongoDB',
        'Machine Learning',
        'Data Analysis',
        'REST APIs',
        'Git'
      ],
      careers: [
        'Full Stack Developer',
        'Machine Learning Engineer',
        'Data Scientist',
        'Software Engineer',
        'Backend Developer'
      ],
      summary: 'Strong technical background in web development and ML. Good fit for senior developer or ML engineer roles.',
      matchScore: 85
    };

    console.log('✅ Mock AI analysis complete');
    return mockResponse;

    // ============ FUTURE: Real AI API Integration ============
    // Replace the above with actual code like:
    /*
    
    // Example: Using OpenAI API
    const response = await axios.post('https://api.openai.com/v1/chat/completions', {
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: 'You are an expert recruiter. Analyze the resume and extract skills and recommend careers.'
        },
        {
          role: 'user',
          content: `Analyze this resume: ${resumeText}`
        }
      ]
    }, {
      headers: {
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
      }
    });

    // Parse response and extract skills/careers
    const analysisText = response.data.choices[0].message.content;
    const result = parseAIResponse(analysisText);
    return result;
    
    */

  } catch (error) {
    console.error('❌ Error in AI analysis:', error);
    throw error;
  }
};

/**
 * PLACEHOLDER: Parse AI API response
 * This function will parse the AI's response and extract structured data
 * @param {String} aiResponse - Raw response from AI API
 * @returns {Object} - Structured { skills: [...], careers: [...] }
 */
const parseAIResponse = (aiResponse) => {
  // TODO: Implement parsing logic based on your AI API response format
  // For now, returns empty structure
  return {
    skills: [],
    careers: [],
    summary: aiResponse
  };
};

module.exports = {
  analyzeResume,
  parseAIResponse
};