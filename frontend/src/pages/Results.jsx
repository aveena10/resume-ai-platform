/**
 * FRONTEND - Results Page
 * Purpose: Display analysis results from resume
 * Shows detected skills, career recommendations, and summary
 */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ResultCard from '../components/ResultCard';

const Results = () => {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Retrieve results from sessionStorage
    const storedResults = sessionStorage.getItem('analysisResults');

    if (storedResults) {
      try {
        const data = JSON.parse(storedResults);
        setResults(data);
        console.log('📊 Results loaded:', data);
      } catch (error) {
        console.error('Error parsing results:', error);
      }
    }

    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="container">
        <p className="loading">Loading results...</p>
      </div>
    );
  }

  if (!results) {
    return (
      <div className="container">
        <h1>No Results Available</h1>
        <p>Please upload a resume first.</p>
        <Link to="/upload">
          <button>Go Back to Upload</button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>📊 Your Resume Analysis Results</h1>

      <div className="success">
        ✓ Resume analyzed successfully!
      </div>

      {/* Display Results */}
      <ResultCard 
        skills={results.skills}
        careers={results.careers}
        summary={results.summary}
        matchScore={results.matchScore}
      />

      <hr style={{ margin: '2rem 0', border: 'none', borderTop: '1px solid #e0e0e0' }} />

      <h3>📝 What's Next?</h3>
      <p>
        Use these insights to:
      </p>
      <ul>
        <li>Focus on developing skills in your target career areas</li>
        <li>Highlight relevant skills in your resume</li>
        <li>Explore job listings for recommended positions</li>
        <li>Consider upskilling in trending technologies</li>
      </ul>

      <div style={{ marginTop: '2rem' }}>
        <Link to="/upload">
          <button>📤 Analyze Another Resume</button>
        </Link>
        <Link to="/">
          <button className="secondary">🏠 Back to Home</button>
        </Link>
      </div>
    </div>
  );
};

export default Results;