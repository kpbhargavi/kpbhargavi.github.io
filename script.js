const LENS_CONTENT = {
  all: {
    tagline: "Building grounded AI workflows with LangGraph & RAG — backed by solid Java and Spring Boot engineering.",
    summary: "Computer Science graduate (8.2 CGPA) with hands-on internship experience shipping end-to-end RAG pipelines, ChromaDB vector search, and Flask/Ollama inference APIs — paired with Core Java, Spring Boot, MySQL, and hybrid ML systems achieving 92% classification accuracy.",
    order: ["project-cyberai", "project-jobrec"],
    note: "Ordered for: All-Round Engineering"
  },
  java: {
    tagline: "Java & Spring Boot backend developer with REST API design, MySQL modeling, and ML integration.",
    summary: "Computer Science graduate (8.2 CGPA) trained in Core Java, OOP, Collections, Exception Handling, JDBC, Spring Boot, DSA, and SQL. Built an AI-Powered Job Recommendation System on Spring Boot + MySQL with automated ranking and Cosine Similarity matching, plus modular Flask REST APIs during internship.",
    order: ["project-jobrec", "project-cyberai"],
    note: "Prioritized for: Java & Backend Roles"
  },
  aiml: {
    tagline: "AI/ML & Generative AI engineer shipping RAG pipelines, Agentic AI workflows, and hybrid ML models.",
    summary: "AI & ML Intern at Thopstech (Jun–Nov 2026) building end-to-end RAG and agentic workflows with LangChain, LangGraph, ChromaDB, Ollama, and prompt guardrails. Engineered Cyber-AI (XGBoost + Random Forest + SVM) achieving 92% phishing URL classification accuracy across 20+ extracted features.",
    order: ["project-cyberai", "project-jobrec"],
    note: "Prioritized for: AI/ML & GenAI Roles"
  }
};

const RAG_STAGES = {
  ingest: {
    title: "Document Embedding & Indexing",
    text: "Built preprocessing and embedding steps for domain documents so downstream RAG queries retrieve concise, relevant context chunks rather than relying on ungrounded model memory."
  },
  chroma: {
    title: "ChromaDB Vector Store & Semantic Search",
    text: "Implemented vector indexing, document embedding storage, and semantic similarity search using ChromaDB for efficient document retrieval and context-based information extraction."
  },
  langgraph: {
    title: "LangChain & LangGraph Agentic Orchestration",
    text: "Developed end-to-end RAG pipelines and agentic AI workflows using Python, LangChain, and LangGraph to coordinate retrieval and reasoning steps for context-aware responses."
  },
  ollama: {
    title: "Ollama Open-Source LLMs & Guardrails",
    text: "Integrated open-source Large Language Models (LLMs) using Ollama and applied prompt engineering techniques and system guardrails for domain-specific conversational applications."
  },
  flask: {
    title: "Modular Flask RESTful APIs",
    text: "Designed and integrated modular RESTful APIs using Flask to handle LLM inference requests, validate input payloads, and deliver clean structured JSON responses."
  }
};

const SKILL_CATEGORIES = [
  {
    name: "Java & Backend",
    items: [
      { label: "Core Java", src: ["jobrec"] },
      { label: "OOPS Concepts", src: ["jobrec"] },
      { label: "Collections Framework", src: ["jobrec"] },
      { label: "Exception Handling", src: ["jobrec"] },
      { label: "JDBC", src: [] },
      { label: "Spring Boot", src: ["jobrec"] },
      { label: "REST APIs", src: ["jobrec", "intern"] },
      { label: "DSA", src: [] }
    ]
  },
  {
    name: "Generative AI & LLMs",
    items: [
      { label: "Agentic AI", src: ["intern"] },
      { label: "RAG Pipelines", src: ["intern"] },
      { label: "LangChain", src: ["intern"] },
      { label: "LangGraph", src: ["intern"] },
      { label: "Ollama", src: ["intern"] },
      { label: "LLMs", src: ["intern"] },
      { label: "Prompt Engineering", src: ["intern"] }
    ]
  },
  {
    name: "Machine Learning & DL",
    items: [
      { label: "XGBoost", src: ["cyber"] },
      { label: "Random Forest", src: ["cyber"] },
      { label: "SVM", src: ["cyber"] },
      { label: "Cosine Similarity", src: ["jobrec"] },
      { label: "Feature Engineering", src: ["cyber"] },
      { label: "Evaluation Metrics", src: ["cyber"] },
      { label: "ANN / CNN / RNN", src: [] },
      { label: "Transformers & NLP", src: [] }
    ]
  },
  {
    name: "Languages & Libraries",
    items: [
      { label: "Java", src: ["jobrec"] },
      { label: "Python (Basics)", src: ["intern", "cyber", "jobrec"] },
      { label: "Pandas", src: ["cyber"] },
      { label: "NumPy", src: ["cyber"] },
      { label: "Scikit-learn", src: ["cyber", "jobrec"] },
      { label: "Matplotlib & Seaborn", src: [] }
    ]
  },
  {
    name: "Databases & Vector Stores",
    items: [
      { label: "MySQL", src: ["jobrec"] },
      { label: "ChromaDB", src: ["intern"] }
    ]
  },
  {
    name: "Web & Developer Tools",
    items: [
      { label: "Flask", src: ["intern", "cyber"] },
      { label: "Django (familiar)", src: [] },
      { label: "HTML / CSS / JS", src: ["cyber"] },
      { label: "Git & GitHub", src: ["intern"] },
      { label: "VS Code & Eclipse", src: [] }
    ]
  }
];

const RESUME_LEXICON = [
  { key: "java", label: "Java" },
  { key: "spring boot", label: "Spring Boot" },
  { key: "rest api", label: "REST APIs", alt: ["restful", "rest apis"] },
  { key: "mysql", label: "MySQL" },
  { key: "sql", label: "SQL" },
  { key: "jdbc", label: "JDBC" },
  { key: "oop", label: "OOPS", alt: ["oops", "object-oriented"] },
  { key: "collections", label: "Collections Framework" },
  { key: "data structures", label: "DSA", alt: ["dsa", "algorithms"] },
  { key: "python", label: "Python" },
  { key: "flask", label: "Flask" },
  { key: "django", label: "Django" },
  { key: "langchain", label: "LangChain" },
  { key: "langgraph", label: "LangGraph" },
  { key: "rag", label: "RAG", alt: ["retrieval-augmented"] },
  { key: "agentic", label: "Agentic AI" },
  { key: "chromadb", label: "ChromaDB", alt: ["vector database", "vector db"] },
  { key: "ollama", label: "Ollama" },
  { key: "llm", label: "LLMs", alt: ["llms", "large language model", "large language models"] },
  { key: "prompt engineering", label: "Prompt Engineering" },
  { key: "xgboost", label: "XGBoost" },
  { key: "random forest", label: "Random Forest" },
  { key: "svm", label: "SVM" },
  { key: "scikit-learn", label: "Scikit-learn", alt: ["sklearn"] },
  { key: "pandas", label: "Pandas" },
  { key: "numpy", label: "NumPy" },
  { key: "matplotlib", label: "Matplotlib" },
  { key: "seaborn", label: "Seaborn" },
  { key: "nlp", label: "NLP" },
  { key: "transformers", label: "Transformers" },
  { key: "feature engineering", label: "Feature Engineering" },
  { key: "machine learning", label: "Machine Learning", alt: ["ml"] },
  { key: "git", label: "Git & GitHub", alt: ["github"] },
  { key: "html", label: "HTML" },
  { key: "css", label: "CSS" },
  { key: "javascript", label: "JavaScript" }
];

const TRACKED_COMMON_GAPS = [
  { key: "docker", label: "Docker" },
  { key: "kubernetes", label: "Kubernetes" },
  { key: "aws", label: "AWS" },
  { key: "microservices", label: "Microservices" },
  { key: "kafka", label: "Kafka" },
  { key: "redis", label: "Redis" },
  { key: "react", label: "React" },
  { key: "pytorch", label: "PyTorch" },
  { key: "tensorflow", label: "TensorFlow" },
  { key: "fastapi", label: "FastAPI" },
  { key: "postgresql", label: "PostgreSQL" },
  { key: "mongodb", label: "MongoDB" }
];

const JD_PRESETS = {
  java: "Looking for a Junior Java Backend Developer with strong Core Java, OOPS, Collections Framework, Spring Boot, REST APIs, JDBC, MySQL, Data Structures and Algorithms, Git, and familiarity with Microservices or Docker.",
  genai: "Seeking a GenAI Engineer to build RAG pipelines and Agentic AI workflows using Python, LangChain, LangGraph, Ollama, open-source LLMs, ChromaDB vector database, Prompt Engineering, Flask REST APIs, Git, and AWS.",
  ml: "Hiring an AI/ML Engineer skilled in Python, Machine Learning, Scikit-learn, XGBoost, Random Forest, SVM, Feature Engineering, Pandas, NumPy, NLP, Transformers, Flask, SQL, and PyTorch."
};

// Theme toggle
const themeBtn = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "dark" || savedTheme === "light") {
  document.documentElement.dataset.theme = savedTheme;
  themeBtn.textContent = savedTheme === "dark" ? "Light" : "Dark";
}
themeBtn.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  localStorage.setItem("portfolio-theme", next);
  themeBtn.textContent = next === "dark" ? "Light" : "Dark";
});

// Recruiter Lens Switcher
const lensButtons = document.querySelectorAll(".lens-btn");
const heroTagline = document.getElementById("hero-tagline");
const heroSummary = document.getElementById("hero-summary");
const projectsContainer = document.getElementById("projects-container");
const projectsOrderNote = document.getElementById("projects-order-note");

lensButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.lens;
    const cfg = LENS_CONTENT[key];
    lensButtons.forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
    heroTagline.textContent = cfg.tagline;
    heroSummary.textContent = cfg.summary;
    projectsOrderNote.textContent = cfg.note;
    cfg.order.forEach((id) => {
      const node = document.getElementById(id);
      if (node) projectsContainer.appendChild(node);
    });
  });
});

// RAG Pipeline Nodes
const ragNodes = document.querySelectorAll("#rag-nodes .pipeline-node");
const ragDetail = document.getElementById("rag-detail");
ragNodes.forEach((node) => {
  node.addEventListener("click", () => {
    const info = RAG_STAGES[node.dataset.stage];
    ragNodes.forEach((n) => n.setAttribute("aria-pressed", n === node ? "true" : "false"));
    ragDetail.innerHTML = `<strong>${info.title}:</strong> ${info.text}`;
  });
});

// Cyber-AI URL Feature Preview
const urlInput = document.getElementById("url-demo-input");
const urlBtn = document.getElementById("url-demo-btn");
const urlOutput = document.getElementById("url-demo-output");

function inspectUrl() {
  const raw = (urlInput.value || "").trim();
  const specialCount = (raw.match(/[@\-_?=&%]/g) || []).length;
  const hasAt = raw.includes("@");
  const isHttps = raw.toLowerCase().startsWith("https://");
  const hasRedirect = /redirect|login|verify|secure|http.*http/i.test(raw);
  const metrics = [
    { k: "URL Length", v: `${raw.length} chars`, warn: raw.length > 54 },
    { k: "Special Chars", v: `${specialCount}`, warn: specialCount >= 4 },
    { k: "Transport", v: isHttps ? "HTTPS" : "HTTP / Other", warn: !isHttps },
    { k: "Redirect / @ Cue", v: hasAt || hasRedirect ? "Flagged" : "Clean", warn: hasAt || hasRedirect }
  ];
  urlOutput.innerHTML = metrics
    .map(
      (m) => `<div class="feat-cell"><div class="feat-k">${m.k}</div><div class="feat-v mono ${m.warn ? "warn" : "ok"}">${m.v}</div></div>`
    )
    .join("");
}
urlBtn.addEventListener("click", inspectUrl);
urlInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") inspectUrl();
});
inspectUrl();

// Skills Matrix
const skillsGrid = document.getElementById("skills-grid");
function renderSkills(filter = "all") {
  skillsGrid.innerHTML = SKILL_CATEGORIES.map((cat) => {
    const chips = cat.items
      .map((item) => {
        const match = filter === "all" || item.src.includes(filter);
        return `<span class="chip" data-active="${filter !== "all" && match}" data-dim="${filter !== "all" && !match}">${item.label}</span>`;
      })
      .join("");
    return `<div class="skill-card"><h3>${cat.name}</h3><div class="chip-wrap">${chips}</div></div>`;
  }).join("");
}
const filterBtns = document.querySelectorAll(".filter-btn");
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
    renderSkills(btn.dataset.source);
  });
});
renderSkills("all");

// JD Match Checker
const jdInput = document.getElementById("jd-input");
const jdResults = document.getElementById("jd-results");
const jdScoreText = document.getElementById("jd-score-text");
const jdScoreBar = document.getElementById("jd-score-bar");
const jdMatched = document.getElementById("jd-matched");
const jdMissing = document.getElementById("jd-missing");

function matchesTerm(text, entry) {
  const terms = [entry.key, ...(entry.alt || [])];
  return terms.some((t) => new RegExp(`\\b${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(text));
}

function runJdMatch() {
  const text = (jdInput.value || "").trim();
  if (!text) return;
  const matched = RESUME_LEXICON.filter((item) => matchesTerm(text, item));
  const missing = TRACKED_COMMON_GAPS.filter((item) => matchesTerm(text, item));
  const total = matched.length + missing.length;
  const pct = total > 0 ? Math.round((matched.length / total) * 100) : 0;

  jdResults.classList.remove("hidden");
  jdScoreText.textContent = total > 0 ? `${pct}% (${matched.length}/${total} detected skills)` : "No standard tech terms detected";
  jdScoreBar.style.width = `${pct}%`;

  jdMatched.innerHTML = matched.length
    ? matched.map((m) => `<span class="chip ok">✓ ${m.label}</span>`).join("")
    : `<span class="muted">None matched from the checked lexicon.</span>`;

  jdMissing.innerHTML = missing.length
    ? missing.map((m) => `<span class="chip">${m.label}</span>`).join("")
    : `<span style="color:var(--ok);font-size:0.78rem;">No common gaps detected in this sample JD.</span>`;
}
document.getElementById("btn-run-match").addEventListener("click", runJdMatch);
document.querySelectorAll(".jd-preset").forEach((btn) => {
  btn.addEventListener("click", () => {
    jdInput.value = JD_PRESETS[btn.dataset.preset];
    runJdMatch();
  });
});

// Copy Email & Print
const copyBtn = document.getElementById("btn-copy-email");
copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("kpbhargavi02@gmail.com");
  } catch {
    const ta = document.createElement("textarea");
    ta.value = "kpbhargavi02@gmail.com";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  }
  const orig = copyBtn.textContent;
  copyBtn.textContent = "Copied!";
  setTimeout(() => {
    copyBtn.textContent = orig;
  }, 1600);
});
document.getElementById("btn-print").addEventListener("click", () => window.print());
