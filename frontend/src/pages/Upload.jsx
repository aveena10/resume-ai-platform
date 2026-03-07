/**
 * FRONTEND - Upload Page
 * Purpose: Page where users upload resume and submit for analysis
 * Handles file upload, shows loading state, and redirects to results
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ResumeUpload from '../components/ResumeUpload';
import { uploadResume } from '../services/api';

const Upload = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Handle resume upload
  const handleUpload = async (file) => {
    setLoading(true);
    setError(null);

    try {
      console.log('📤 Uploading resume:', file.name);

      // Call API to upload resume
      const response = await uploadResume(file);

      console.log('✅ Upload successful:', response);

      // Store results in sessionStorage so Results page can access them
      sessionStorage.setItem('analysisResults', JSON.stringify(response.data));

      // Redirect to Results page
      setTimeout(() => {
        navigate('/results');
      }, 500);

    } catch (err) {
      console.error('❌ Upload failed:', err);
      setError(
        err.response?.data?.error || 
        'Failed to analyze resume. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>Upload Your Resume</h1>
      
      {error && (
        <div className="error">
          {error}
        </div>
      )}

      <ResumeUpload onUpload={handleUpload} loading={loading} />

      {loading && (
        <div className="loading">
          <p>⏳ Analyzing your resume with AI...</p>
          <p>This may take a moment...</p>
        </div>
      )}

      <hr style={{ margin: '2rem 0', border: 'none', borderTop: '1px solid #e0e0e0' }} />

      <h3>📋 Requirements</h3>
      <ul>
        <li>File Format: PDF only</li>
        <li>Maximum File Size: 5 MB</li>
        <li>Your file is secure and will not be stored</li>
      </ul>
    </div>
  );
};

export default Upload;