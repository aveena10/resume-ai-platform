/**
 * FRONTEND - API Service
 * Purpose: Handle all HTTP requests to backend using Axios
 * Contains reusable functions for API calls
 */

import axios from 'axios';

// Create Axios instance with base URL pointing to backend
// Backend runs on localhost:5000
const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

/**
 * Test if backend is running
 * @returns {Promise} - Response from /api/test endpoint
 */
export const testBackend = async () => {
  try {
    const response = await API.get('/test');
    return response.data;
  } catch (error) {
    console.error('Error testing backend:', error);
    throw error;
  }
};

/**
 * Upload resume PDF to backend
 * @param {File} file - The PDF file object from file input
 * @returns {Promise} - { skills: [...], careers: [...], summary: '...' }
 */
export const uploadResume = async (file) => {
  try {
    // Create FormData object to send file
    // FormData is used for multipart/form-data requests (file uploads)
    const formData = new FormData();
    formData.append('resume', file);

    // Configure Axios for multipart data
    const config = {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    };

    // Send POST request to /api/upload
    const response = await API.post('/upload', formData, config);
    
    return response.data;
  } catch (error) {
    console.error('Error uploading resume:', error);
    throw error;
  }
};

export default API;