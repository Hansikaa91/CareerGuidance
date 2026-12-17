import { useState, useEffect } from "react";
import RoadmapCard from "./components/RoadmapCard";
import {
  CAREER_PATHS,
  INITIAL_CHECKLIST,
  INTEREST_QUESTIONS,
} from "./data/careerPaths";
import "./App.css";

const STORAGE_KEY = "careerguidance_checklist_v1";

export default function App() {
  const [activeTab, setActiveTab] = useState("paths");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedId, setSelectedId] = useState(CAREER_PATHS[0]?.id || "");
  const [quizAnswers, setQuizAnswers] = useState({});
  const [newTask, setNewTask] = useState("");
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // Ignore storage read errors
    }
    return INITIAL_CHECKLIST;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Ignore storage write errors
    }
  }, [tasks]);

  const filteredCareers = CAREER_PATHS.filter((career) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      career.title.toLowerCase().includes(q) ||
      (career.summary && career.summary.toLowerCase().includes(q)) ||
      (career.skills && career.skills.some((s) => s.toLowerCase().includes(q)))
    );
  });

  const selectedCareer =
    CAREER_PATHS.find((c) => c.id === selectedId) ||
    filteredCareers[0] ||
    CAREER_PATHS[0];

  const handleSelectOption = (questionId, careerId) => {
    setQuizAnswers((prev) => ({ ...prev, [questionId]: careerId }));
  };

  const getRecommendedCareer = () => {
    const scores = {};
    for (const career of CAREER_PATHS) {
      scores[career.id] = 0;
    }
    for (const careerId of Object.values(quizAnswers)) {
      if (careerId && scores[careerId] !== undefined) {
        scores[careerId] += 1;
      }
    }
    let bestId = CAREER_PATHS[0]?.id;
    let bestScore = -1;
    for (const [id, score] of Object.entries(scores)) {
      if (score > bestScore) {
        bestScore = score;
        bestId = id;
      }
    }
    return CAREER_PATHS.find((c) => c.id === bestId) || null;
  };

  const recommendedCareer =
    Object.keys(quizAnswers).length > 0 ? getRecommendedCareer() : null;

  const handleAddTask = (e) => {
    e.preventDefault();
    const trimmed = newTask.trim();
    if (!trimmed) return;
    setTasks((prev) => [
      ...prev,
      { id: Date.now().toString(), text: trimmed, done: false },
    ]);
    setNewTask("");
  };

  const handleAddSkillToChecklist = (skillText) => {
    const exists = tasks.some(
      (t) => t.text.toLowerCase() === skillText.toLowerCase()
    );
    if (exists) return;
    setTasks((prev) => [
      ...prev,
      { id: Date.now().toString(), text: skillText, done: false },
    ]);
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const completedCount = tasks.filter((t) => t.done).length;
  const completionPercent = tasks.length
    ? Math.round((completedCount / tasks.length) * 100)
    : 0;

  return (
    <div className="app-shell">
      <header className="hero">
        <h1>CareerGuidance</h1>
        <p>
          Explore career roadmaps, match your interests, and track preparation
          milestones.
        </p>
        <nav className="tabs">
          <button
            type="button"
            className={activeTab === "paths" ? "tab active" : "tab"}
            onClick={() => setActiveTab("paths")}
          >
            Career Paths
          </button>
          <button
            type="button"
            className={activeTab === "matcher" ? "tab active" : "tab"}
            onClick={() => setActiveTab("matcher")}
          >
            Interest Matcher
          </button>
          <button
            type="button"
            className={activeTab === "checklist" ? "tab active" : "tab"}
            onClick={() => setActiveTab("checklist")}
          >
            Checklist ({completedCount}/{tasks.length})
          </button>
        </nav>
      </header>

      <main className="container">
        {activeTab === "paths" && (
          <section className="card">
            <div className="toolbar">
              <input
                type="search"
                className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search career tracks or skills..."
              />
              <div className="track-pills">
                {filteredCareers.map((career) => (
                  <button
                    key={career.id}
                    type="button"
                    className={
                      selectedCareer?.id === career.id ? "pill active" : "pill"
                    }
                    onClick={() => setSelectedId(career.id)}
                  >
                    {career.title}
                  </button>
                ))}
              </div>
            </div>

            {selectedCareer ? (
              <RoadmapCard
                career={selectedCareer}
                onAddSkill={handleAddSkillToChecklist}
              />
            ) : (
              <p>No matching career paths found.</p>
            )}
          </section>
        )}

        {activeTab === "matcher" && (
          <section className="card">
            <h2>Interest Matcher</h2>
            {INTEREST_QUESTIONS.map((q) => (
              <div key={q.id} className="question-block">
                <p className="question-text">{q.question}</p>
                <div className="options-grid">
                  {q.options.map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      className={
                        quizAnswers[q.id] === opt.careerId
                          ? "option-btn selected"
                          : "option-btn"
                      }
                      onClick={() => handleSelectOption(q.id, opt.careerId)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            {recommendedCareer && (
              <div className="suggestion-box">
                <div>
                  <strong>Suggested Track:</strong> {recommendedCareer.title}{" "}
                  {recommendedCareer.timeline
                    ? `(${recommendedCareer.timeline})`
                    : ""}
                </div>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => {
                    setSelectedId(recommendedCareer.id);
                    setActiveTab("paths");
                  }}
                >
                  Open Roadmap
                </button>
              </div>
            )}
          </section>
        )}

        {activeTab === "checklist" && (
          <section className="card">
            <h2>Preparation Checklist</h2>
            <p className="progress-label">
              Completed: {completedCount} of {tasks.length} ({completionPercent}
              %)
            </p>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${completionPercent}%` }}
              />
            </div>

            <form onSubmit={handleAddTask} className="task-form">
              <input
                type="text"
                className="task-input"
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                placeholder="Add a milestone or topic..."
              />
              <button type="submit" className="btn-primary">
                Add
              </button>
            </form>

            <ul className="task-list">
              {tasks.map((task) => (
                <li key={task.id} className="task-item">
                  <label className="task-label">
                    <input
                      type="checkbox"
                      checked={task.done}
                      onChange={() => toggleTask(task.id)}
                    />
                    <span className={task.done ? "task-done" : ""}>
                      {task.text}
                    </span>
                  </label>
                  <button
                    type="button"
                    className="btn-remove"
                    onClick={() => deleteTask(task.id)}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
    </div>
  );
}