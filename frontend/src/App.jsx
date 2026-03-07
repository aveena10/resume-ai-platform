/**
 * FRONTEND - App Component
 * Purpose: Main app component with routing and navigation
 * Uses React Router for page navigation
 */

import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Upload from './pages/Upload';
import Results from './pages/Results';

function App() {
  return (
    <Router>
      {/* Navigation Bar */}
      <nav>
        <h1>🤖 Resume AI</h1>
        <div>
          <Link to="/">Home</Link>
          <Link to="/upload">Upload Resume</Link>
        </div>
      </nav>

      {/* Page Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/results" element={<Results />} />
      </Routes>

      {/* Footer */}
      <footer style={{
        textAlign: 'center',
        padding: '2rem',
        color: '#888',
        marginTop: '2rem',
        borderTop: '1px solid #e0e0e0'
      }}>
        <p>
          © 2024 AI Resume Screening Platform | B.Tech CSE (AI & ML) Mini Project
        </p>
        <p style={{ fontSize: '0.9rem' }}>
          Built with React, Node.js, and Express
        </p>
      </footer>
    </Router>
  );
}

export default App;