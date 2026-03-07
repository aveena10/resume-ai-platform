/**
 * FRONTEND - ResultCard Component
 * Purpose: Display detected skills and recommended careers in card format
 * Props:
 * - skills: array of skill strings
 * - careers: array of career recommendation strings
 * - summary: brief text summary of analysis
 * - matchScore: percentage match score
 */

const ResultCard = ({ skills, careers, summary, matchScore }) => {
  return (
    <div className="results-container">
      {/* Skills Card */}
      <div className="card">
        <h3>🔧 Detected Skills</h3>
        {skills && skills.length > 0 ? (
          <ul>
            {skills.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>
        ) : (
          <p>No skills detected</p>
        )}
      </div>

      {/* Career Recommendations Card */}
      <div className="card">
        <h3>💼 Recommended Careers</h3>
        {careers && careers.length > 0 ? (
          <ul>
            {careers.map((career, index) => (
              <li key={index}>{career}</li>
            ))}
          </ul>
        ) : (
          <p>No career recommendations available</p>
        )}
      </div>

      {/* Summary and Score */}
      {summary && (
        <div style={{ gridColumn: '1 / -1' }} className="card">
          <h3>📊 Analysis Summary</h3>
          <p>{summary}</p>
          {matchScore && (
            <p>
              <strong>Match Score: {matchScore}%</strong>
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default ResultCard;