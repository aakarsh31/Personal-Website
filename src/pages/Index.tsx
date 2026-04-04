import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import PlanetBackground from "@/components/PlanetBackground";
import NavBar from "@/components/NavBar";
import ScrollSpine from "@/components/ScrollSpine";
import { PixelBrain, PixelRAG, PixelAgents } from "@/components/PixelArt";
import { AnimatedMetric } from "@/hooks/useCountUp";

/* ── SVG icons ── */
const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
);
const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
);

const roles = ["AI/ML Engineer", "GenAI Engineer", "RAG Systems Architect", "Agentic AI Builder"];

const useTypingAnimation = () => {
  const [currentRole, setCurrentRole] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const role = roles[currentRole];
    const timer = setTimeout(() => {
      if (!deleting) {
        if (text.length < role.length) setText(role.slice(0, text.length + 1));
        else setTimeout(() => setDeleting(true), 2000);
      } else {
        if (text.length > 0) setText(text.slice(0, -1));
        else { setDeleting(false); setCurrentRole((p) => (p + 1) % roles.length); }
      }
    }, deleting ? 35 : 75);
    return () => clearTimeout(timer);
  }, [text, deleting, currentRole]);
  return text;
};

const Section = ({ id, children, className = "" }: { id: string; children: React.ReactNode; className?: string }) => (
  <section id={id} className={`min-h-screen flex items-center relative z-10 py-24 ${className}`}>
    <div className="container mx-auto px-6 lg:pl-16 lg:px-20">
      <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.7 }}>
        {children}
      </motion.div>
    </div>
  </section>
);

const SectionHeader = ({ num, title, numColor }: { num: string; title: string; numColor: string }) => (
  <div className="flex items-center gap-4 mb-8">
    <span className="font-display text-[10px] tracking-widest" style={{ color: numColor }}>{num}</span>
    <span className="font-display text-sm tracking-[4px] uppercase" style={{ color: "#e0d2ff" }}>{title}</span>
    <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, rgba(200,150,255,0.25), transparent)" }} />
  </div>
);

const projects = [
  {
    title: "Clinical LLM Fine-Tuning", sub: "QLORA ABLATION STUDY",
    desc: "Fine-tuned Llama 3.2 3B on MedQA via QLoRA. Full LoRA rank ablation (r=4/8/16/32). 59.2% accuracy vs 10% baseline — a 6x improvement. 4-bit quantization: 27% lower latency.",
    tech: ["QLoRA", "Unsloth", "PEFT", "FastAPI", "Docker", "WandB"],
    metric: "6x", metricLabel: "accuracy",
    github: "https://github.com/aakarsh31/qlora-llm-finetuning",
    casestudy: "/projects/clinical-llm", art: "brain" as const,
    color: "#56ffd6", barClass: "project-bar-teal", subClass: "sub-teal", metricStyle: { color: "#56ffd6" },
    hoverBorder: "rgba(86,255,214,0.35)",
  },
  {
    title: "RAG Medical Chatbot", sub: "END-TO-END PRODUCTION PIPELINE",
    desc: "Production Q&A chatbot with hybrid BM25 + dense search & cross-encoder reranking. +15% faithfulness and +30% context recall improvement. Automated Docker + AWS CI/CD pipeline.",
    tech: ["LangChain", "GPT-4o", "Pinecone", "Flask", "AWS", "RAGAS"],
    metric: "+30%", metricLabel: "recall",
    github: "https://github.com/aakarsh31/E2E-Medical-Chatbot",
    casestudy: "/projects/rag-chatbot", art: "rag" as const,
    color: "#ff6ef7", barClass: "project-bar-magenta", subClass: "sub-mag", metricStyle: { color: "#ff6ef7" },
    hoverBorder: "rgba(255,110,247,0.35)",
  },
  {
    title: "Multi-Agent Financial Analysis", sub: "LANGGRAPH PIPELINE",
    desc: "6-node agentic AI pipeline using LangGraph & LLaMA 3.3 70B. Live market data via yfinance. LangSmith tracing for per-agent cost & latency observability.",
    tech: ["LangGraph", "LLaMA 70B", "Groq", "FastAPI", "Pydantic"],
    metric: "6", metricLabel: "agents",
    github: "https://github.com/aakarsh31/FinanceAgent-LangGraph",
    casestudy: "/projects/langgraph-finance", art: "agents" as const,
    color: "#ffbe3c", barClass: "project-bar-amber", subClass: "sub-amber", metricStyle: { color: "#ffbe3c" },
    hoverBorder: "rgba(255,190,60,0.35)",
  },
];

const Index = () => {
  const typedRole = useTypingAnimation();

  return (
    <div className="min-h-screen" style={{ background: "#0a0618" }}>
      <PlanetBackground />
      <ScrollSpine />
      <NavBar />

      {/* ===== HERO ===== */}
      <section className="min-h-screen flex items-center relative z-10">
        <div className="container mx-auto px-6 lg:pl-16 lg:px-20">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>

            <p className="font-display text-[10px] tracking-widest uppercase mb-5 flex items-center gap-3"
              style={{ color: "#56ffd6" }}>
              <span className="inline-block w-5 h-px bg-current" />
              SIGNAL ACQUIRED · AVAILABLE MAY 2026 · FULL-TIME
            </p>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold leading-tight mb-4"
              style={{ color: "#f0e8ff" }}>
              Aakarsh Reddy Thumma
            </h1>

            <div className="h-10 md:h-14 flex items-center">
              <span className="font-display text-lg md:text-2xl" style={{ color: "rgba(224,210,255,0.6)" }}>
                <span style={{ color: "#56ffd6" }}>{typedRole}</span>
                <span className="terminal-cursor" />
              </span>
            </div>

            <p className="max-w-xl mt-6 text-sm md:text-base leading-relaxed" style={{ color: "rgba(224,210,255,0.6)" }}>
              Specializing in LLM fine-tuning, agentic AI, and RAG systems.{" "}
              <span className="gradient-text font-semibold">6x accuracy gains</span> via QLoRA ·{" "}
              <span className="gradient-text font-semibold">58% F1 boost</span> on production systems ·{" "}
              <span className="gradient-text font-semibold">+30% recall improvement</span> on RAG pipelines.
            </p>

            {/* Stat chips */}
            <div className="flex flex-wrap gap-2 mt-6">
              <span className="stat-chip stat-chip-teal"><b>6×</b> accuracy</span>
              <span className="stat-chip stat-chip-magenta"><b>58%</b> F1 boost</span>
              <span className="stat-chip stat-chip-amber"><b>+30%</b> recall</span>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-3 mt-7">
              <a href="mailto:aakarsh3110@gmail.com" className="btn-nms btn-nms-teal">get_in_touch()</a>
              <a href="/Aakarsh_Resume.pdf" download className="btn-nms btn-nms-magenta">download_resume()</a>
              <a href="https://github.com/aakarsh31" target="_blank" rel="noopener noreferrer"
                className="btn-nms btn-nms-amber flex items-center gap-1.5">
                <GitHubIcon /> GitHub
              </a>
              <a href="https://www.linkedin.com/in/aakarsh-reddy-991a67241/" target="_blank" rel="noopener noreferrer"
                className="btn-nms btn-nms-amber flex items-center gap-1.5">
                <LinkedInIcon /> LinkedIn
              </a>
            </div>
          </motion.div>
        </div>

        {/* Planet illustration */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-70 pointer-events-none hidden lg:block">
          <svg width="400" height="440" viewBox="0 0 400 440" fill="none">
            <circle cx="215" cy="215" r="178" stroke="#b478ff" strokeWidth="1" strokeOpacity="0.1"/>
            <circle cx="215" cy="215" r="158" stroke="#ff6ef7" strokeWidth="0.8" strokeOpacity="0.16"/>
            <circle cx="215" cy="215" r="135" stroke="#56ffd6" strokeWidth="0.6" strokeOpacity="0.18"/>
            <circle cx="215" cy="215" r="122" fill="#1a0a35"/>
            <ellipse cx="175" cy="180" rx="68" ry="52" fill="#2d1060" fillOpacity="0.9"/>
            <ellipse cx="248" cy="235" rx="72" ry="56" fill="#1e0845" fillOpacity="0.9"/>
            <ellipse cx="195" cy="258" rx="52" ry="36" fill="#3a0d6e" fillOpacity="0.8"/>
            <ellipse cx="160" cy="195" rx="30" ry="19" fill="#56ffd6" fillOpacity="0.17"/>
            <ellipse cx="250" cy="218" rx="23" ry="15" fill="#ff6ef7" fillOpacity="0.21"/>
            <ellipse cx="205" cy="255" rx="19" ry="12" fill="#ffbe3c" fillOpacity="0.18"/>
            <ellipse cx="228" cy="172" rx="14" ry="10" fill="#56ffd6" fillOpacity="0.14"/>
            <circle cx="215" cy="215" r="122" stroke="#b478ff" strokeWidth="2.5" fill="none" strokeOpacity="0.55"/>
            <path d="M 111 153 A 122 122 0 0 1 317 178" stroke="#ff6ef7" strokeWidth="3" fill="none" strokeOpacity="0.32" strokeLinecap="round"/>
            <path d="M 103 168 A 122 122 0 0 1 322 192" stroke="#56ffd6" strokeWidth="1.5" fill="none" strokeOpacity="0.22" strokeLinecap="round"/>
            <ellipse cx="215" cy="223" rx="168" ry="22" stroke="#ffbe3c" strokeWidth="1.5" fill="none" strokeOpacity="0.32"/>
            <ellipse cx="215" cy="227" rx="150" ry="18" stroke="#ff6ef7" strokeWidth="0.8" fill="none" strokeOpacity="0.18"/>
            <polygon points="215,143 233,153 233,173 215,183 197,173 197,153" stroke="#56ffd6" strokeWidth="0.6" fill="none" strokeOpacity="0.28"/>
            <polygon points="188,218 200,225 200,239 188,246 176,239 176,225" stroke="#ff6ef7" strokeWidth="0.5" fill="none" strokeOpacity="0.22"/>
            <line x1="93" y1="178" x2="337" y2="178" stroke="#56ffd6" strokeWidth="0.5" strokeOpacity="0.13" strokeDasharray="4 8"/>
            <line x1="93" y1="248" x2="337" y2="248" stroke="#ff6ef7" strokeWidth="0.5" strokeOpacity="0.11" strokeDasharray="4 8"/>
            {/* HUD brackets */}
            <line x1="82" y1="82" x2="114" y2="82" stroke="#56ffd6" strokeWidth="1" strokeOpacity="0.38"/>
            <line x1="82" y1="82" x2="82" y2="114" stroke="#56ffd6" strokeWidth="1" strokeOpacity="0.38"/>
            <line x1="348" y1="82" x2="316" y2="82" stroke="#56ffd6" strokeWidth="1" strokeOpacity="0.38"/>
            <line x1="348" y1="82" x2="348" y2="114" stroke="#56ffd6" strokeWidth="1" strokeOpacity="0.38"/>
            <line x1="82" y1="348" x2="114" y2="348" stroke="#ff6ef7" strokeWidth="1" strokeOpacity="0.38"/>
            <line x1="82" y1="348" x2="82" y2="316" stroke="#ff6ef7" strokeWidth="1" strokeOpacity="0.38"/>
            <line x1="348" y1="348" x2="316" y2="348" stroke="#ff6ef7" strokeWidth="1" strokeOpacity="0.38"/>
            <line x1="348" y1="348" x2="348" y2="316" stroke="#ff6ef7" strokeWidth="1" strokeOpacity="0.38"/>
            <text x="85" y="78" fontFamily="Share Tech Mono,monospace" fontSize="9" fill="#56ffd6" fillOpacity="0.45">SYS-4471</text>
            <text x="258" y="78" fontFamily="Share Tech Mono,monospace" fontSize="9" fill="#56ffd6" fillOpacity="0.45">CLASS-M</text>
            <text x="85" y="364" fontFamily="Share Tech Mono,monospace" fontSize="9" fill="#ff6ef7" fillOpacity="0.45">LUSH</text>
            <text x="280" y="364" fontFamily="Share Tech Mono,monospace" fontSize="9" fill="#ff6ef7" fillOpacity="0.45">INHABITED</text>
            <circle cx="97" cy="143" r="3" fill="#56ffd6" fillOpacity="0.65"/>
            <circle cx="90" cy="158" r="2" fill="#ff6ef7" fillOpacity="0.55"/>
            <circle cx="342" cy="172" r="2.5" fill="#ffbe3c" fillOpacity="0.65"/>
            <circle cx="352" cy="192" r="1.5" fill="#56ffd6" fillOpacity="0.45"/>
          </svg>
        </div>
      </section>

      {/* ===== GLYPH DIVIDER ===== */}
      <div className="relative z-10 px-6 lg:px-20">
        <div className="glyph-strip">◈ ⬡ ◈ ⬡ ◈ ⬡ ◈ ⬡ ◈ ⬡ ◈ ⬡ ◈ ⬡ ◈ ⬡ ◈ ⬡ ◈ ⬡ ◈ ⬡ ◈ ⬡ ◈ ⬡ ◈ ⬡ ◈ ⬡ ◈ ⬡ ◈ ⬡ ◈ ⬡ ◈ ⬡ ◈ ⬡ ◈ ⬡ ◈ ⬡ ◈ ⬡ ◈ ⬡ ◈ ⬡ ◈ ⬡ ◈ ⬡ ◈ ⬡ ◈ ⬡ ◈</div>
      </div>

      {/* ===== ABOUT ===== */}
      <Section id="about">
        <div className="glass-card hud-corner-teal p-8 md:p-10 max-w-2xl md:ml-auto">
          <SectionHeader num="01" title="About" numColor="#56ffd6" />
          <div className="space-y-4 text-sm leading-relaxed" style={{ color: "rgba(224,210,255,0.65)" }}>
            <p style={{ color: "#f0e8ff", fontSize: "15px", fontWeight: 600 }}>
              I aim to build AI systems that don't just vibe in demos — they survive production.
            </p>
            <p>
              I work at the intersection of{" "}
              <span style={{ color: "#56ffd6" }}>large language models</span>,{" "}
              <span style={{ color: "#ff6ef7" }}>retrieval-augmented generation</span>, and{" "}
              <span style={{ color: "#ffbe3c" }}>agentic AI</span> — focusing on fine-tuning, evaluating, and deploying models that hold up outside of notebooks.
            </p>
            <p>
              I'm currently finishing my M.S. in Data Science at{" "}
              <span style={{ color: "#f0e8ff" }}>Stevens Institute of Technology</span> (GPA: 3.75). Before that, I worked at{" "}
              <span style={{ color: "#f0e8ff" }}>Arcadis IBI Group</span>, contributing to a traffic prediction platform for the Bangalore Traffic Police.
            </p>
            <p>
              From QLoRA ablation studies to RAGAS evaluations, to Dockerized FastAPI deployments with CI/CD on AWS — I focus on building systems that actually work when it matters.
            </p>
            <p style={{ color: "rgba(200,150,255,0.4)", fontStyle: "italic", fontSize: "12px", paddingTop: "8px" }}>
              Off the clock: watching basketball and building patience the hard way in multiplayer games.
            </p>
          </div>
          <div className="mt-6 pt-4" style={{ borderTop: "1px solid rgba(200,150,255,0.1)" }}>
            <span className="font-display text-[10px] tracking-widest" style={{ color: "rgba(200,150,255,0.35)" }}>
              ◈ STATUS · OPEN TO OPPORTUNITIES · JERSEY CITY, NJ
            </span>
          </div>
        </div>
      </Section>

      {/* ===== EXPERIENCE ===== */}
      <Section id="experience">
        <div className="glass-card hud-corner-magenta p-8 md:p-10 max-w-2xl">
          <SectionHeader num="02" title="Experience" numColor="#ff6ef7" />

          <div className="mb-3 flex flex-col md:flex-row md:items-center md:justify-between">
            <h3 className="font-display text-base" style={{ color: "#f0e8ff" }}>
              Data Scientist Intern{" "}
              <span style={{ color: "#56ffd6" }}>@ Arcadis IBI Group</span>
            </h3>
            <span className="font-display text-xs" style={{ color: "rgba(200,150,255,0.5)" }}>Jan – Jul 2024</span>
          </div>
          <p className="font-display text-xs mb-4" style={{ color: "rgba(200,150,255,0.45)" }}>Hyderabad, India</p>
          <ul className="space-y-3">
            {[
              "Built ConvLSTM traffic prediction system for Bangalore Traffic Police's 'ASTraM' — boosted F1 score by 58% over baseline",
              "Designed end-to-end pipeline for live traffic cam video processing with EasyOCR license plate extraction",
              "Trained custom YOLOv8n achieving 81% mAP across 10 classes by augmenting Indian Driving Dataset",
            ].map((b, i) => (
              <li key={i} className="flex gap-3 text-sm leading-relaxed" style={{ color: "rgba(224,210,255,0.65)" }}>
                <span style={{ color: "#56ffd6", marginTop: "2px", flexShrink: 0 }}>▹</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>

          <h3 className="font-display text-base mt-10 mb-4" style={{ color: "#ff6ef7" }}>Education</h3>
          <div className="grid gap-4">
            {[
              { school: "Stevens Institute of Technology", degree: "M.S., Data Science", gpa: "3.75", period: "Sep 2024 – May 2026" },
              { school: "Mahindra University", degree: "B.Tech, Artificial Intelligence", gpa: "", period: "Sep 2020 – Aug 2024" },
            ].map((e, i) => (
              <div key={i} className="p-4 rounded" style={{ border: "1px solid rgba(200,150,255,0.15)" }}>
                <p className="font-display text-sm" style={{ color: "#f0e8ff" }}>{e.school}</p>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mt-1 font-display gap-1"
                  style={{ fontSize: "11px", color: "rgba(200,150,255,0.5)" }}>
                  <span>{e.degree}</span>
                  <span>{e.period}</span>
                  {e.gpa && <span style={{ color: "#56ffd6" }}>GPA: {e.gpa}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ===== PROJECTS ===== */}
      <Section id="projects">
        <div className="max-w-4xl md:ml-auto space-y-4">
          <div className="glass-card p-6 md:p-8">
            <SectionHeader num="03" title="Projects" numColor="#ffbe3c" />
          </div>

          {projects.map((p, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className={`glass-card p-6 md:p-8 group relative overflow-hidden ${p.barClass} transition-all duration-500`}
              style={{ borderColor: "rgba(200,150,255,0.12)" }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = p.hoverBorder)}
              onMouseLeave={e => (e.currentTarget.style.borderColor = "rgba(200,150,255,0.12)")}
            >
              <div className="flex flex-col md:flex-row gap-6">
                {/* Pixel art */}
                <div className="w-36 h-36 md:w-40 md:h-40 shrink-0 self-center md:self-start flex items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity duration-500 pixel-art-glow">
                  {p.art === "brain"  && <PixelBrain />}
                  {p.art === "rag"    && <PixelRAG />}
                  {p.art === "agents" && <PixelAgents />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-display text-base transition-colors" style={{ color: "#f0e8ff" }}
                        onMouseEnter={e => (e.currentTarget.style.color = p.color)}
                        onMouseLeave={e => (e.currentTarget.style.color = "#f0e8ff")}
                      >{p.title}</h3>
                      <p className="font-display text-[10px] tracking-widest mt-0.5" style={{ color: p.color, opacity: 0.7 }}>{p.sub}</p>
                    </div>
                    <div className="text-right shrink-0 ml-4">
                      <AnimatedMetric value={p.metric}
                        className="font-display text-2xl md:text-3xl font-bold block"
                        style={p.metricStyle as React.CSSProperties}
                      />
                      <span className="font-display tracking-widest uppercase" style={{ fontSize: "9px", color: "rgba(224,210,255,0.35)" }}>{p.metricLabel}</span>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed mb-4" style={{ color: "rgba(224,210,255,0.6)" }}>{p.desc}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {p.tech.map((t) => (
                      <span key={t} className="font-display text-[10px] px-2.5 py-1 tracking-wide transition-colors rounded-sm"
                        style={{ border: "1px solid rgba(200,150,255,0.18)", color: "rgba(224,210,255,0.5)" }}>{t}</span>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <Link to={p.casestudy}
                      className="font-display text-[11px] px-3 py-1 rounded transition-all duration-300"
                      style={{ color: p.color, border: `1px solid ${p.color}40` }}>
                      case study →
                    </Link>
                    <a href={p.github} target="_blank" rel="noopener noreferrer"
                      className="font-display text-[11px] px-3 py-1 rounded transition-all duration-300"
                      style={{ color: "rgba(224,210,255,0.45)", border: "1px solid rgba(224,210,255,0.15)" }}>
                      ↗ code
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ===== SKILLS ===== */}
      <Section id="skills">
        <div className="glass-card hud-corner-amber p-8 md:p-10 max-w-2xl">
          <SectionHeader num="04" title="Skills" numColor="#ffbe3c" />

          {[
            {
              label: "AI / ML", color: "#56ffd6", chipClass: "skill-chip-teal",
              skills: ["PyTorch","TensorFlow","HuggingFace","QLoRA","Unsloth","PEFT","LangChain","LangGraph","LangSmith","GPT-4o","RAG","Agentic AI","OpenCV","Scikit-learn","Pandas","WandB"],
            },
            {
              label: "Languages & Tools", color: "#ffbe3c", chipClass: "skill-chip-amber",
              skills: ["Python","SQL","R","C++","Flask","FastAPI","Streamlit","Gradio","REST APIs","Docker","Git","Apache Spark","AWS","Pinecone","Pydantic","Groq","Pytest"],
            },
          ].map((cat, ci) => (
            <div key={ci} className={ci > 0 ? "mt-8" : ""}>
              <h3 className="font-display text-[9px] mb-4 tracking-widest uppercase" style={{ color: cat.color }}>
                ◈ {cat.label}
              </h3>
              <div className="flex flex-wrap">
                {cat.skills.map((s) => (
                  <span key={s} className={`skill-chip ${cat.chipClass}`}>{s}</span>
                ))}
              </div>
            </div>
          ))}

          <h3 className="font-display text-[9px] mt-10 mb-4 tracking-widest uppercase" style={{ color: "#ff6ef7" }}>
            ◈ Publications
          </h3>
          <div className="space-y-4">
            {[
              { title: "Self-Organizing Map for Automated Quality Assessment in Algorithmic Music Computation", venue: "IEEE ICETCI 2024", doi: "10.1109/ICETCI62771.2024.10704148" },
              { title: "Cardiac Arrhythmia Detection Using QRS Analysis", venue: "Springer SIST, ICACECS 2025. Accepted.", doi: "" },
            ].map((pub, i) => (
              <div key={i} className="pl-4" style={{ borderLeft: "2px solid rgba(255,110,247,0.25)" }}>
                <p className="text-xs font-medium" style={{ color: "#f0e8ff" }}>{pub.title}</p>
                <p className="font-display mt-1" style={{ fontSize: "10px", color: "rgba(200,150,255,0.5)" }}>{pub.venue}</p>
                {pub.doi && (
                  <a href={`https://doi.org/${pub.doi}`} target="_blank" rel="noopener noreferrer"
                    className="font-display mt-0.5 inline-block hover:underline transition-colors"
                    style={{ fontSize: "10px", color: "#56ffd6" }}>
                    doi:{pub.doi}
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ===== CONTACT ===== */}
      <Section id="contact" className="text-center">
        <div className="glass-card hud-corner-teal p-8 md:p-10 max-w-lg mx-auto">
          <SectionHeader num="05" title="Contact" numColor="#56ffd6" />
          <p className="text-sm leading-relaxed mb-8" style={{ color: "rgba(224,210,255,0.6)" }}>
            Currently completing my M.S. at Stevens and actively looking for full-time AI/ML opportunities starting May 2026. Let's connect.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="mailto:aakarsh3110@gmail.com" className="btn-nms btn-nms-teal">send_message()</a>
            <a href="/Aakarsh_Resume.pdf" download className="btn-nms btn-nms-magenta">download_resume()</a>
          </div>
          <div className="flex justify-center items-center gap-6 mt-8">
            <a href="https://github.com/aakarsh31" target="_blank" rel="noopener noreferrer"
              className="transition-colors" style={{ color: "rgba(200,150,255,0.5)" }}
              onMouseEnter={e => (e.currentTarget.style.color = "#56ffd6")}
              onMouseLeave={e => (e.currentTarget.style.color = "rgba(200,150,255,0.5)")}>
              <GitHubIcon />
            </a>
            <a href="https://www.linkedin.com/in/aakarsh-reddy-991a67241/" target="_blank" rel="noopener noreferrer"
              className="transition-colors" style={{ color: "rgba(200,150,255,0.5)" }}
              onMouseEnter={e => (e.currentTarget.style.color = "#56ffd6")}
              onMouseLeave={e => (e.currentTarget.style.color = "rgba(200,150,255,0.5)")}>
              <LinkedInIcon />
            </a>
            <a href="mailto:aakarsh3110@gmail.com"
              className="font-display transition-colors" style={{ fontSize: "10px", color: "rgba(200,150,255,0.5)" }}
              onMouseEnter={e => (e.currentTarget.style.color = "#56ffd6")}
              onMouseLeave={e => (e.currentTarget.style.color = "rgba(200,150,255,0.5)")}>
              aakarsh3110@gmail.com
            </a>
          </div>
        </div>
        <p className="font-display mt-16 relative z-10" style={{ fontSize: "10px", color: "rgba(200,150,255,0.25)" }}>
          Built by Aakarsh Reddy Thumma
        </p>
      </Section>
    </div>
  );
};

export default Index;
