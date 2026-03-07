/**
 * FRONTEND - Home Page
 * Purpose: Landing page explaining the platform
 * Shows platform features and links to upload page
 */

import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="container">
      <h1>🚀 AI-Powered Resume Screening Platform</h1>
      
      <p style={{ fontSize: '1.1rem', color: '#555', marginBottom: '2rem' }}>
        Welcome! This platform uses artificial intelligence to analyze your resume,
        extract key skills, and recommend suitable career paths for you.
      </p>

      <h2>How It Works</h2>
      <div style={{ lineHeight: '2' }}>
        <p>
          <strong>1. Upload Your Resume</strong><br/>
          Upload your resume in PDF format (max 5MB)
        </p>
        <p>
          <strong>2. AI Analysis</strong><br/>
          Our AI reads your resume and extracts skills, experience, and expertise
        </p>
        <p>
          <strong>3. Get Recommendations</strong><br/>
          View detected skills and recommended career paths tailored to your profile
        </p>
      </div>

      <h2>Features</h2>
      <ul>
        <li>✅ Instant Resume Analysis</li>
        <li>✅ Skill Detection & Extraction</li>
        <li>✅ Career Recommendations</li>
        <li>✅ Professional Insights</li>
        <li>✅ Secure File Handling</li>
      </ul>

      <div style={{ marginTop: '2rem', textAlign: 'center' }}>
        <Link to="/upload">
          <button style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
            Get Started →
          </button>
        </Link>
      </div>

      <hr style={{ margin: '2rem 0', border: 'none', borderTop: '1px solid #e0e0e0' }} />

      <h3>About This Project</h3>
      <p>
        This is a B.Tech CSE (AI & ML) mini project designed to demonstrate:
      </p>
      <ul>
        <li>Full-stack web development with React and Express</li>
        <li>File handling and processing</li>
        <li>Integration with external AI APIs</li>
        <li>RESTful API design</li>
        <li>Team-based development practices</li>
      </ul>
    </div>
  );
};

export default Home;