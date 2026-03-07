/**
 * FRONTEND - ResumeUpload Component
 * Purpose: Display file input form for uploading resume PDF
 * Props:
 * - onUpload: callback function when file is selected and submitted
 * - loading: boolean to show loading state
 */

import { useState } from 'react';

const ResumeUpload = ({ onUpload, loading }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState(null);

  // Handle file selection
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setError(null);

    // Validate file
    if (file) {
      // Check file type
      if (file.type !== 'application/pdf') {
        setError('Please select a PDF file');
        setSelectedFile(null);
        return;
      }

      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError('File size must be less than 5MB');
        setSelectedFile(null);
        return;
      }

      setSelectedFile(file);
    }
  };

  // Handle form submission
  const handleSubmit = (event) => {
    event.preventDefault();

    if (!selectedFile) {
      setError('Please select a resume file');
      return;
    }

    // Call parent's onUpload callback with the file
    onUpload(selectedFile);
    
    // Reset form
    setSelectedFile(null);
    document.querySelector('input[type="file"]').value = '';
  };

  return (
    <div className="form-group">
      <h2>Upload Your Resume</h2>
      
      {error && <div className="error">{error}</div>}

      <form onSubmit={handleSubmit}>
        <label htmlFor="resume-file">
          <strong>Select PDF Resume:</strong>
        </label>
        <input
          id="resume-file"
          type="file"
          accept=".pdf"
          onChange={handleFileChange}
          disabled={loading}
        />

        {selectedFile && (
          <p style={{ marginTop: '0.5rem', color: '#27ae60' }}>
            ✓ Selected: {selectedFile.name}
          </p>
        )}

        <button 
          type="submit" 
          disabled={loading || !selectedFile}
          style={{
            opacity: loading || !selectedFile ? 0.6 : 1,
            cursor: loading || !selectedFile ? 'not-allowed' : 'pointer'
          }}
        >
          {loading ? 'Analyzing Resume...' : 'Upload & Analyze'}
        </button>
      </form>
    </div>
  );
};

export default ResumeUpload;