// app.js – standalone React app (runs via Babel in index.html)

const { useState } = React;

const TOPICS = ["Energy Efficiency","E-Waste Management","Sustainable Hardware","Green Software"];
const TYPES = ["Article","Video","Infographic"];

const initialContent = [
  {
    id: "c1",
    title: "Top 10 Energy-Saving Tips for Data Centers",
    topic: "Energy Efficiency",
    type: "Article",
    author: "Admin",
    description: "Quick wins to reduce power usage effectiveness (PUE) without heavy CAPEX.",
    url: "#"
  },
  {
    id: "c2",
    title: "How to Recycle Laptops Responsibly",
    topic: "E-Waste Management",
    type: "Article",
    author: "Contributor",
    description: "Refurbish, resell, or send to certified e-waste recyclers instead of landfill.",
    url: "#"
  }
];

const initialThreads = [
  {
    id: "t1",
    title: "Best practices for laptop lifecycle?",
    author: "Aisha",
    posts: [
      { id: "p1", author: "Ken", body: "We tag devices at purchase and track battery cycles. Replace around 700 cycles." }
    ]
  }
];

const quiz = {
  id: "q1",
  title: "Green IT Basics Quiz",
  passScore: 2,
  questions: [
    {
      id: "q1-1",
      prompt: "Which metric is commonly used to measure data-center energy efficiency?",
      options: ["CAGR", "PUE", "MTBF", "RTO"],
      answerIndex: 1
    },
    {
      id: "q1-2",
      prompt: "Which is the most responsible way to handle end-of-life devices?",
      options: ["Landfill disposal", "Office storage", "Certified e-waste recycling", "Incineration"],
      answerIndex: 2
    }
  ]
};

function Section({ icon, title, subtitle, children }) {
  return (
    <section className="card">
      <div className="section-head">
        <span className="icon-emoji">{icon}</span>
        <div>
          <h2>{title}</h2>
          {subtitle && <p className="muted">{subtitle}</p>}
        </div>
      </div>
      {children}
    </section>
  );
}

function Home() {
  return (
    <div className="grid-2">
      <Section
        icon="🌱"
        title="Welcome to GreenIT"
        subtitle="Learn, share, and manage sustainable tech practices."
      >
        <p style={{ fontSize: "13px", marginTop: 4 }}>
          This portal is designed to help students and contributors explore topics like energy efficiency,
          sustainable hardware, and responsible e-waste handling. Switch tabs above to browse content,
          join discussions, attempt quizzes, or manage learning materials.
        </p>
      </Section>

      <Section
        icon="⭐"
        title="Quick highlights"
        subtitle="Why Green IT matters"
      >
        <ul className="list">
          <li className="list-item">
            <h3>Lower carbon footprint</h3>
            <p className="muted">Efficient data centers and devices reduce electricity usage and emissions.</p>
          </li>
          <li className="list-item">
            <h3>Responsible disposal</h3>
            <p className="muted">Proper e-waste processes prevent toxic materials from entering the environment.</p>
          </li>
        </ul>
      </Section>
    </div>
  );
}

function ContentLibrary({ role }) {
  const [items, setItems] = useState(initialContent);
  const [filter, setFilter] = useState({ topic: "", type: "", q: "" });
  const [draft, setDraft] = useState({
    title: "",
    topic: TOPICS[0],
    type: TYPES[0],
    description: "",
    url: ""
  });

  const filtered = items.filter(item => {
    if (filter.topic && item.topic !== filter.topic) return false;
    if (filter.type && item.type !== filter.type) return false;
    if (filter.q) {
      const text = (item.title + item.description).toLowerCase();
      if (!text.includes(filter.q.toLowerCase())) return false;
    }
    return true;
  });

  function addItem(e) {
    e.preventDefault();
    if (!draft.title.trim()) return;

    const newItem = {
      id: Math.random().toString(36).slice(2),
      title: draft.title.trim(),
      topic: draft.topic,
      type: draft.type,
      author: role === "admin" ? "Admin" : "Contributor",
      description: draft.description.trim() || "No description provided.",
      url: draft.url.trim() || "#"
    };
    setItems(prev => [newItem, ...prev]);
    setDraft({
      title: "",
      topic: TOPICS[0],
      type: TYPES[0],
      description: "",
      url: ""
    });
  }

  return (
    <div className="grid-2">
      <Section icon="📚" title="Content library" subtitle="Filter Green IT learning materials.">
        <div className="label">Filter</div>
        <div style={{ display: "flex", gap: 8, marginBottom: 8, flexWrap: "wrap" }}>
          <select
            value={filter.topic}
            onChange={e => setFilter({ ...filter, topic: e.target.value })}
          >
            <option value="">All topics</option>
            {TOPICS.map(t => <option key={t} value={t}>{t}</option>)}
          </select>

          <select
            value={filter.type}
            onChange={e => setFilter({ ...filter, type: e.target.value })}
          >
            <option value="">All types</option>
            {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>

          <input
            type="text"
            placeholder="Search title/description…"
            value={filter.q}
            onChange={e => setFilter({ ...filter, q: e.target.value })}
          />
        </div>

        <ul className="list">
          {filtered.map(item => (
            <li key={item.id} className="list-item">
              <h3>{item.title}</h3>
              <p className="muted">{item.description}</p>
              <div className="badge-row">
                <span className="badge green">{item.topic}</span>
                <span className="badge blue">{item.type}</span>
                <span className="badge pink">By {item.author}</span>
              </div>
            </li>
          ))}
          {filtered.length === 0 && (
            <p className="muted">No content found. Try adjusting the filters.</p>
          )}
        </ul>
      </Section>

      <Section
        icon="➕"
        title={role === "admin" ? "Add new content (Admin)" : "Suggest content"}
        subtitle={role === "admin"
          ? "Create new learning materials for students."
          : "Contributors can draft content ideas."}
      >
        <form onSubmit={addItem}>
          <div className="label">Title</div>
          <input
            type="text"
            value={draft.title}
            onChange={e => setDraft({ ...draft, title: e.target.value })}
          />

          <div className="label">Topic</div>
          <select
            className="full"
            value={draft.topic}
            onChange={e => setDraft({ ...draft, topic: e.target.value })}
          >
            {TOPICS.map(t => <option key={t} value={t}>{t}</option>)}
          </select>

          <div className="label">Type</div>
          <select
            className="full"
            value={draft.type}
            onChange={e => setDraft({ ...draft, type: e.target.value })}
          >
            {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>

          <div className="label">Short description</div>
          <textarea
            value={draft.description}
            onChange={e => setDraft({ ...draft, description: e.target.value })}
          />

          <div className="label">Optional URL</div>
          <input
            type="text"
            placeholder="https://…"
            value={draft.url}
            onChange={e => setDraft({ ...draft, url: e.target.value })}
          />

          <div style={{ marginTop: 10, textAlign: "right" }}>
            <button className="btn" type="submit">
              {role === "admin" ? "Publish" : "Submit idea"}
            </button>
          </div>
        </form>
      </Section>
    </div>
  );
}

function Forum() {
  const [threads, setThreads] = useState(initialThreads);
  const [newThread, setNewThread] = useState({ title: "", body: "" });

  function addThread(e) {
    e.preventDefault();
    if (!newThread.title.trim() || !newThread.body.trim()) return;

    const thread = {
      id: Math.random().toString(36).slice(2),
      title: newThread.title.trim(),
      author: "Student",
      posts: [
        { id: "p1", author: "Student", body: newThread.body.trim() }
      ]
    };
    setThreads(prev => [thread, ...prev]);
    setNewThread({ title: "", body: "" });
  }

  return (
    <div className="grid-2">
      <Section icon="💬" title="Discussion forum" subtitle="Ask questions and share tips.">
        {threads.map(t => (
          <div key={t.id} className="thread">
            <div className="thread-title">{t.title}</div>
            <div className="thread-meta">Started by {t.author}</div>
            {t.posts.map(p => (
              <div key={p.id} className="post">
                <strong>{p.author}:</strong> {p.body}
              </div>
            ))}
          </div>
        ))}
        {threads.length === 0 && <p className="muted">No discussions yet.</p>}
      </Section>

      <Section icon="✏️" title="Start a new thread">
        <form onSubmit={addThread}>
          <div className="label">Title</div>
          <input
            type="text"
            value={newThread.title}
            onChange={e => setNewThread({ ...newThread, title: e.target.value })}
          />
          <div className="label">Question / idea</div>
          <textarea
            value={newThread.body}
            onChange={e => setNewThread({ ...newThread, body: e.target.value })}
          />
          <div style={{ marginTop: 10, textAlign: "right" }}>
            <button className="btn" type="submit">Post</button>
          </div>
        </form>
      </Section>
    </div>
  );
}

function Quizzes() {
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  function submitQuiz() {
    let score = 0;
    quiz.questions.forEach(q => {
      if (answers[q.id] === q.answerIndex) score++;
    });
    const passed = score >= quiz.passScore;
    setResult({ score, passed });
  }

  return (
    <Section icon="🧠" title="Quizzes" subtitle="Test your Green IT understanding.">
      <h3 style={{ marginTop: 0 }}>{quiz.title}</h3>
      {quiz.questions.map(q => (
        <div key={q.id} className="quiz-question">
          <p>{q.prompt}</p>
          <div className="options">
            {q.options.map((opt, i) => (
              <label key={i}>
                <input
                  type="radio"
                  name={q.id}
                  checked={answers[q.id] === i}
                  onChange={() => setAnswers({ ...answers, [q.id]: i })}
                />
                <span>{opt}</span>
              </label>
            ))}
          </div>
        </div>
      ))}

      <button className="btn" onClick={submitQuiz}>Submit quiz</button>

      {result && (
        <div className="result">
          <p>Score: {result.score} / {quiz.questions.length}</p>
          <p className="muted">
            {result.passed
              ? "Nice! You passed the basic Green IT quiz."
              : "Keep going — review the content and try again."}
          </p>
        </div>
      )}
    </Section>
  );
}

function Analytics() {
  return (
    <Section icon="📊" title="Simple analytics" subtitle="Demo engagement stats (static example).">
      <div className="analytics-row">
        <div className="analytics-card">
          <div className="muted">Weekly logins</div>
          <div style={{ fontSize: 18, fontWeight: 600 }}>177</div>
        </div>
        <div className="analytics-card">
          <div className="muted">Content views</div>
          <div style={{ fontSize: 18, fontWeight: 600 }}>950</div>
        </div>
        <div className="analytics-card">
          <div className="muted">Quiz attempts</div>
          <div style={{ fontSize: 18, fontWeight: 600 }}>42</div>
        </div>
      </div>
      <p className="muted" style={{ marginTop: 8 }}>
        In a full implementation this section can be powered by data from DynamoDB or another backend.
      </p>
    </Section>
  );
}

function Admin({ role }) {
  return (
    <Section icon="🛡️" title="Admin view" subtitle="Role-based access example.">
      <p style={{ fontSize: 13 }}>
        Current role: <strong>{role}</strong>
      </p>
      {role === "admin" ? (
        <ul className="list">
          <li className="list-item">
            <h3>Approve new content</h3>
            <p className="muted">Review and publish content suggested by contributors.</p>
          </li>
          <li className="list-item">
            <h3>Moderate discussions</h3>
            <p className="muted">Remove inappropriate posts and guide conversations.</p>
          </li>
        </ul>
      ) : (
        <p className="muted">
          Switch to the <strong>Admin</strong> role in the top-right to see administrative actions.
        </p>
      )}
    </Section>
  );
}

function App() {
  const [route, setRoute] = useState("home");
  const [role, setRole] = useState("learner");
  const [isAuthed, setIsAuthed] = useState(false);

  return (
    <div className="wrap">
      <nav className="nav">
        <div className="brand">GreenIT</div>
        <div className="tabs">
          {["home","content","forum","quizzes","analytics","admin"].map(key => (
            <button
              key={key}
              className={`tab ${route === key ? "active" : ""}`}
              onClick={() => setRoute(key)}
            >
              {key[0].toUpperCase() + key.slice(1)}
            </button>
          ))}
        </div>
        <div className="nav-right">
          <select value={role} onChange={e => setRole(e.target.value)}>
            <option value="learner">Learner</option>
            <option value="contributor">Contributor</option>
            <option value="admin">Admin</option>
          </select>
          <button
            className="btn ghost"
            onClick={() => setIsAuthed(v => !v)}
          >
            {isAuthed ? "Sign out" : "Sign in"}
          </button>
        </div>
      </nav>

      <main className="container">
        {route === "home" && <Home />}
        {route === "content" && <ContentLibrary role={role} />}
        {route === "forum" && <Forum />}
        {route === "quizzes" && <Quizzes />}
        {route === "analytics" && <Analytics />}
        {route === "admin" && <Admin role={role} />}
      </main>
    </div>
  );
}

// Mount app
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
