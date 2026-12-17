export default function RoadmapCard({ career, onAddSkill }) {
  if (!career) return null;

  return (
    <div className="roadmap-card">
      <div className="roadmap-header">
        <div>
          <h2>{career.title}</h2>
          <p className="roadmap-summary">{career.summary}</p>
        </div>
        {career.timeline && (
          <span className="timeline-badge">{career.timeline}</span>
        )}
      </div>

      <div className="roadmap-grid">
        <div className="roadmap-box">
          <h3>Core Skills</h3>
          <ul className="skill-list">
            {career.skills.map((skill) => (
              <li key={skill} className="skill-item">
                <span>{skill}</span>
                <button
                  type="button"
                  className="btn-small"
                  onClick={() => onAddSkill(skill)}
                >
                  + Checklist
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="roadmap-box">
          <h3>Key Milestones</h3>
          <ol className="milestone-list">
            {career.milestones.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}