import { useState } from "react";
import Icon from "./icons.jsx";
import CrashDemo from "./CrashDemo.jsx";
import ThemeToggle from "./ThemeToggle.jsx";

const EMAIL = "harshitpalpb@gmail.com";

const expertise = [
  ["Event-driven platforms", "Kafka pipelines with schema governance, retries, dead-letter queues and idempotent processing."],
  ["Backend microservices", "Java and Spring Boot services, REST and gRPC APIs, and high-throughput data pipelines."],
  ["Agentic AI", "Durable multi-step agent workflows with human approval and crash recovery."],
  ["RAG and document AI", "OCR, semantic chunking, hybrid search and answers with citations."],
  ["Cloud and reliability", "Kubernetes on AWS and Azure, tracing, SLOs and incident response."],
  ["Evaluation and security", "RAGAS and LLM-as-judge checks in CI, with defences against prompt injection."]
];

const domains = ["Workforce management", "Payroll", "Global travel", "Airline reservations"];
const stack = ["Java", "Spring Boot", "Python", "Apache Kafka", "PostgreSQL", "Redis", "LangChain", "LangGraph", "Kubernetes", "Docker", "AWS", "Azure"];

const repos = {
  "Forge": "https://github.com/itsharshitpal/forge-common",
  "Document Intelligence Platform": "https://github.com/itsharshitpal/forge-common",
  "Autonomous Report Generator": "https://github.com/itsharshitpal/forge-common",
  "SDLC Automation": "https://github.com/itsharshitpal/forge-common",
};

const projects = [
  {
    type: "Open source, built independently", title: "Forge", steps: ['Request', 'PII check', 'Semantic cache', 'Model provider'], figure: "240ms", caption: "p95 on cache hits", accent: "",
    description: "An enterprise AI platform: LLM gateway, durable agent orchestration, document search and evaluation.",
    tags: ["Java 21", "Spring Boot", "Kafka", "pgvector", "OpenTelemetry"],
    details: ["34% cache hit rate in load tests", "p95 from 1.9s to 240ms on cache hits", "No lost events across 50+ simulated pod kills"]
  },
  {
    type: "Independent AI project", title: "Document Intelligence Platform", steps: ['Documents', 'Hybrid search', 'Re-ranking', 'Cited answer'], figure: "89%", caption: "retrieval precision", accent: "blue",
    description: "Retrieval-augmented search that answers questions with citations.",
    tags: ["Python", "LangChain", "pgvector"],
    details: ["Hybrid retrieval with re-ranking", "5,000+ documents indexed", "89% retrieval precision on a held-out set"]
  },
  {
    type: "Independent AI project", title: "Autonomous Report Generator", steps: ['Planner', 'Researcher', 'Analyst', 'Writer', 'Your approval'], figure: "<6 min", caption: "per full report", accent: "green",
    description: "Planner, researcher, analyst and writer agents work together, with a human approving the result.",
    tags: ["Python", "LangGraph-style orchestration"],
    details: ["Full report in under 6 minutes", "About 3 hours when done manually"]
  },
  {
    type: "Independent AI project", title: "SDLC Automation", steps: ['Backlog', 'Retrieval', 'Stories', 'Test cases'], figure: "45%", caption: "less story-writing time", accent: "",
    description: "Agents that help analyse requirements and write test cases.",
    tags: ["Python", "Retrieval agents"],
    details: ["About 45% less manual story-writing time on a sample backlog"]
  },
  {
    type: "Product engineering", title: "Election Opinion Poll Platform", steps: ['Capture offline', 'Sync', 'Review'], figure: "", caption: "", accent: "blue",
    description: "A campaign survey platform designed for offline field work, with configurable questionnaires.",
    tags: ["Java", "Spring Boot", "PostgreSQL", "Android", "React"],
    details: ["Offline capture with automatic sync", "Access by role and geography", "Draft recovery and pending uploads"]
  }
];

const nav = [["expertise", "Expertise"], ["about", "About"], ["work", "Projects"], ["contact", "Contact"]];

function Heading({ title, lead }) {
  return <div className="section-heading-row"><h2>{title}</h2>{lead && <p className="section-lead">{lead}</p>}</div>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const go = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home">Harshit Pal</a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}><span /><span /></button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {nav.map(([id, label]) => <button key={id} className="nav-link" onClick={() => go(id)}><Icon name={label} />{label}</button>)}
          <ThemeToggle />
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <h2 className="name">Harshit<br /><span>Pal</span></h2>
            <p className="role">Senior software engineer in distributed systems and AI platforms</p>
            <p className="hero-intro">I build event-driven backends in Java and agentic AI systems in Python, including a payroll platform handling 500K+ events an hour.</p>
            <div className="hero-actions">
              <a className="button-primary" href={`mailto:${EMAIL}`}><Icon name="Email" />Get in touch</a>
              <a className="button-secondary" href="https://github.com/itsharshitpal" target="_blank" rel="noreferrer"><Icon name="GitHub" />GitHub</a>
              <a className="button-secondary" href="https://linkedin.com/in/itsharshitpal" target="_blank" rel="noreferrer"><Icon name="LinkedIn" />LinkedIn</a>
            </div>
          </div>
          <img className="photo" src="/photo.png" alt="Harshit Pal" onError={(e) => { e.currentTarget.style.display = "none"; }} />
        </section>

        <section className="section-wrap content-section" id="expertise">
          <Heading title="Core expertise" />
          <div className="boxes three">
            {expertise.map(([title, text]) => <div className="box" key={title}><Icon name={title} /><h3>{title}</h3><p>{text}</p></div>)}
          </div>
        </section>

        <section className="section-wrap content-section" id="about">
          <Heading title="About me" />
          <div className="boxes">
            <div className="box wide">
              <h3>My journey</h3>
              <p>At Sabre, through Coforge, I owned six Java microservices behind 5M+ daily travel transactions. Since December 2024 I've been at Capgemini working for Volvo Cars, where I architected a payroll event platform across 6 countries and lead a team of 3.</p>
              <p>Alongside that I built Forge, my own AI platform. I studied at IIIT Bangalore and Amity University, and I'm a certified Kafka developer and Claude architect.</p>
            </div>
            <div className="box"><h3>Industry domains</h3><div className="chips">{domains.map((d) => <span key={d}><Icon name={d} />{d}</span>)}</div></div>
            <div className="box"><h3>Tech stack</h3><div className="chips">{stack.map((d) => <span key={d}><Icon name={d} />{d}</span>)}</div></div>
          </div>
        </section>

        <section className="section-wrap content-section" id="work">
          <Heading title="Projects" />
          {/* <div className="demo"><CrashDemo /></div> */}
          <div className="showcase">
            {projects.map((p, i) => (
              <a href={repos[p.title] || undefined} target="_blank" rel="noreferrer" className={`project-card ${p.accent} ${i === 0 ? "featured" : ""}`} key={p.title}>
                <h3><Icon name={p.title} />{p.title}</h3>
                <p>{p.description}</p>
                <ol className="steps">{p.steps.map((step) => <li key={step}>{step}</li>)}</ol>
                {p.figure && <div className="figure"><b>{p.figure}</b><span>{p.caption}</span></div>}
                <div className="tag-row">{p.tags.map((t) => <span className="tag" key={t}><Icon name={t} />{t}</span>)}</div>
                {repos[p.title] && <span className="view-code"><Icon name="GitHub" />View code</span>}
              </a>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <div className="contact-content">
              <h2>Get in touch</h2>
              <a className="contact-email" href={`mailto:${EMAIL}`}><Icon name="Email" />{EMAIL}</a>
            </div>
            <div className="contact-bottom">
              <span>© {new Date().getFullYear()} Harshit Pal</span>
              <div className="social-links">
                <a href="https://github.com/itsharshitpal" target="_blank" rel="noreferrer"><Icon name="GitHub" />GitHub</a>
                <a href="https://linkedin.com/in/itsharshitpal" target="_blank" rel="noreferrer"><Icon name="LinkedIn" />LinkedIn</a>
              </div>
              <a href="#home" className="back-top">Back to top</a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
