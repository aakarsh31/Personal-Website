import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import NeuralMesh from "@/components/NeuralMesh";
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
      <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.7 }}>
        {children}
      </motion.div>
    </div>
  </section>
);

const projects = [
  {
    title: "Clinical LLM Fine-Tuning", sub: "QLoRA Ablation Study",
    desc: "Fine-tuned Llama 3.2 3B on MedQA via QLoRA. Full LoRA rank ablation (r=4/8/16/32). 59.2% accuracy vs 10% baseline — a 6x improvement. 4-bit quantization: 27% lower latency.",
    tech: ["QLoRA", "Unsloth", "PEFT", "FastAPI", "Docker", "WandB"],
    metric: "6x", metricLabel: "accuracy",
    github: "https://github.com/aakarsh31/clinical-llm-finetuning",
    casestudy: "/projects/clinical-llm", art: "brain" as const,
  },
  {
    title: "RAG Medical Chatbot", sub: "End-to-End Production Pipeline",
    desc: "Production Q&A chatbot with hybrid BM25 + dense search & cross-encoder reranking. +15% faithfulness and +30% context recall improvement. Automated Docker + AWS CI/CD pipeline.",
    tech: ["LangChain", "GPT-4o", "Pinecone", "Flask", "AWS", "RAGAS"],
    metric: "+30%", metricLabel: "recall",
    github: "https://github.com/aakarsh31/rag-medical-chatbot",
    casestudy: "/projects/rag-chatbot", art: "rag" as const,
  },
  {
    title: "Multi-Agent Financial Analysis", sub: "LangGraph Pipeline",
    desc: "6-node agentic AI pipeline using LangGraph & LLaMA 3.3 70B. Live market data via yfinance. LangSmith tracing for per-agent cost & latency observability.",
    tech: ["LangGraph", "LLaMA 70B", "Groq", "FastAPI", "Pydantic"],
    metric: "6", metricLabel: "agents",
    github: "https://github.com/aakarsh31/langgraph-financial-analysis",
    casestudy: "/projects/langgraph-finance", art: "agents" as const,
  },
];

const Index = () => {
  const typedRole = useTypingAnimation();
  return (
    <div className="min-h-screen bg-background">
      <NeuralMesh />
      <ScrollSpine />
      <NavBar />

      {/* ===== HERO ===== */}
      <section className="min-h-screen flex items-center relative z-10">
        <div className="container mx-auto px-6 lg:pl-16 lg:px-20">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
            <p className="font-display text-xs text-accent/70 mb-4 tracking-widest uppercase">Available for full-time roles · May 2026</p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold leading-tight mb-4">
              <span className="text-foreground">Aakarsh Reddy Thumma</span>
            </h1>
            <div className="h-10 md:h-14 flex items-center">
              <span className="font-display text-lg md:text-2xl text-muted-foreground">
                <span className="text-primary">{typedRole}</span><span className="terminal-cursor" />
              </span>
            </div>
            <p className="max-w-xl text-muted-foreground mt-6 text-sm md:text-base leading-relaxed">
              Specializing in LLM fine-tuning, agentic AI, and RAG systems.{" "}
              <span className="gradient-text font-semibold">6x accuracy gains</span> via QLoRA ·{" "}
              <span className="gradient-text font-semibold">58% F1 boost</span> on production systems ·{" "}
              <span className="gradient-text font-semibold">+30% recall improvement</span> on RAG pipelines.
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-8">
              <a href="mailto:aakarsh3110@gmail.com" className="font-display text-xs border border-primary/60 text-primary px-5 py-2.5 hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:box-glow-pink">get_in_touch()</a>
              <a href="/Aakarsh_Resume.pdf" download className="font-display text-xs border border-accent/60 text-accent px-5 py-2.5 hover:bg-accent hover:text-accent-foreground transition-all duration-300 hover:box-glow-cyan">download_resume()</a>
              <a href="https://github.com/aakarsh31" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 font-display text-xs border border-primary/40 text-primary px-4 py-2.5 hover:bg-primary hover:text-primary-foreground transition-all duration-300">
                <GitHubIcon /> GitHub
              </a>
              <a href="https://www.linkedin.com/in/aakarsh-reddy-991a67241/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 font-display text-xs border border-primary/40 text-primary px-4 py-2.5 hover:bg-primary hover:text-primary-foreground transition-all duration-300">
                <LinkedInIcon /> LinkedIn
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== ABOUT ===== */}
      <Section id="about">
        <div className="glass-card p-8 md:p-10 max-w-2xl md:ml-auto">
          <h2 className="font-display text-lg md:text-xl text-foreground mb-1 tracking-widest">ABOUT</h2>
          <div className="section-line mb-8" />
          <div className="space-y-4 text-muted-foreground text-sm leading-relaxed">
            <p className="text-foreground text-base font-medium">
              I aim to build AI systems that don't just vibe in demos — they survive production.
            </p>
            <p>
              I work at the intersection of <span className="text-primary">large language models</span>, <span className="text-accent">retrieval-augmented generation</span>, and <span className="text-primary">agentic AI</span> — focusing on fine-tuning, evaluating, and deploying models that hold up outside of notebooks and into real-world use.
            </p>
            <p>
              I'm currently finishing my M.S. in Data Science at <span className="text-foreground">Stevens Institute of Technology</span> (GPA: 3.75). Before that, I worked at <span className="text-foreground">Arcadis IBI Group</span>, where I contributed to a traffic prediction platform for the Bangalore Traffic Police.
            </p>
            <p>
              From QLoRA ablation studies to RAGAS evaluations, to Dockerized FastAPI deployments with CI/CD on AWS — I focus on building systems that actually work when it matters.
            </p>
            <p className="text-muted-foreground/60 italic text-xs pt-2">
              Off the clock: watching basketball and building patience the hard way in multiplayer games.
            </p>
          </div>
        </div>
      </Section>

      {/* ===== EXPERIENCE ===== */}
      <Section id="experience">
        <div className="glass-card p-8 md:p-10 max-w-2xl">
          <h2 className="font-display text-lg md:text-xl text-foreground mb-1 tracking-widest">EXPERIENCE</h2>
          <div className="section-line mb-8" />
          <div className="mb-3 flex flex-col md:flex-row md:items-center md:justify-between">
            <h3 className="font-display text-base text-foreground">Data Scientist Intern <span className="text-primary">@ Arcadis IBI Group</span></h3>
            <span className="font-display text-xs text-muted-foreground">Jan – Jul 2024</span>
          </div>
          <p className="text-muted-foreground text-xs font-display mb-4">Hyderabad, India</p>
          <ul className="space-y-3">
            {["Built ConvLSTM traffic prediction system for Bangalore Traffic Police's 'ASTraM' — boosted F1 score by 58% over baseline",
              "Designed end-to-end pipeline for live traffic cam video processing with EasyOCR license plate extraction",
              "Trained custom YOLOv8n achieving 81% mAP across 10 classes by augmenting Indian Driving Dataset",
            ].map((b, i) => (
              <li key={i} className="flex gap-3 text-muted-foreground text-sm leading-relaxed"><span className="text-accent mt-0.5 shrink-0">▹</span><span>{b}</span></li>
            ))}
          </ul>
          <h3 className="font-display text-base text-foreground mt-10 mb-4"><span className="text-primary">Education</span></h3>
          <div className="grid gap-4">
            {[{ school: "Stevens Institute of Technology", degree: "M.S., Data Science", gpa: "3.75", period: "Sep 2024 – May 2026" },
              { school: "Mahindra University", degree: "B.Tech, Artificial Intelligence", gpa: "", period: "Sep 2020 – Aug 2024" },
            ].map((e, i) => (
              <div key={i} className="border border-border/50 p-4 rounded-lg">
                <p className="font-display text-sm text-foreground">{e.school}</p>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mt-1 font-display text-[11px] text-muted-foreground gap-1">
                  <span>{e.degree}</span><span>{e.period}</span>{e.gpa && <span>GPA: {e.gpa}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ===== PROJECTS ===== */}
      <Section id="projects">
        <div className="max-w-4xl md:ml-auto space-y-6">
          <div className="glass-card p-6 md:p-8">
            <h2 className="font-display text-lg md:text-xl text-foreground mb-1 tracking-widest">PROJECTS</h2>
            <div className="section-line mb-0" />
          </div>
          {projects.map((p, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="glass-card p-6 md:p-8 group hover:border-primary/20 transition-all duration-500 hover:box-glow-pink">
              <div className="flex flex-col md:flex-row gap-6">
                {/* Pixel art — uniform container size */}
                <div className="w-36 h-36 md:w-40 md:h-40 shrink-0 self-center md:self-start flex items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity duration-500">
                  {p.art === "brain" && <PixelBrain />}
                  {p.art === "rag" && <PixelRAG />}
                  {p.art === "agents" && <PixelAgents />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-display text-base text-foreground group-hover:text-primary transition-colors">{p.title}</h3>
                      <p className="font-display text-xs text-accent/60">{p.sub}</p>
                    </div>
                    <div className="text-right shrink-0 ml-4">
                      <AnimatedMetric value={p.metric} className="font-display text-2xl md:text-3xl font-bold gradient-text block" />
                      <span className="font-display text-[9px] text-muted-foreground uppercase tracking-widest">{p.metricLabel}</span>
                    </div>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">{p.desc}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {p.tech.map((t) => (
                      <span key={t} className="font-display text-[10px] px-2.5 py-1 border border-border/60 text-muted-foreground hover:border-primary/30 hover:text-primary transition-colors rounded">{t}</span>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <Link to={p.casestudy} className="font-display text-[11px] text-primary border border-primary/40 px-3 py-1 rounded hover:bg-primary hover:text-primary-foreground transition-all duration-300">case study →</Link>
                    <a href={p.github} target="_blank" rel="noopener noreferrer" className="font-display text-[11px] text-accent/60 border border-accent/30 px-3 py-1 rounded hover:text-accent hover:border-accent/60 transition-all duration-300">↗ code</a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ===== SKILLS ===== */}
      <Section id="skills">
        <div className="glass-card p-8 md:p-10 max-w-2xl">
          <h2 className="font-display text-lg md:text-xl text-foreground mb-1 tracking-widest">SKILLS</h2>
          <div className="section-line mb-8" />
          {[{ label: "AI / ML", skills: ["PyTorch","TensorFlow","HuggingFace","QLoRA","Unsloth","PEFT","LangChain","LangGraph","LangSmith","GPT-4o","RAG","Agentic AI","OpenCV","Scikit-learn","Pandas","WandB"] },
            { label: "Languages & Tools", skills: ["Python","SQL","R","C++","Flask","FastAPI","Streamlit","Gradio","REST APIs","Docker","Git","Apache Spark","AWS","Pinecone","Pydantic","Groq","Pytest"] },
          ].map((cat, ci) => (
            <div key={ci} className={ci > 0 ? "mt-8" : ""}>
              <h3 className="font-display text-accent text-xs mb-4 tracking-widest uppercase">{cat.label}</h3>
              <div className="flex flex-wrap gap-1.5">
                {cat.skills.map((s) => (<span key={s} className="font-display text-[10px] px-2.5 py-1.5 border border-border/50 text-muted-foreground hover:border-primary hover:text-primary transition-all duration-300 cursor-default rounded">{s}</span>))}
              </div>
            </div>
          ))}
          <h3 className="font-display text-accent text-xs mt-10 mb-4 tracking-widest uppercase">Publications</h3>
          <div className="space-y-4">
            {[{ title: "Self-Organizing Map for Automated Quality Assessment in Algorithmic Music Computation", venue: "IEEE ICETCI 2024", doi: "10.1109/ICETCI62771.2024.10704148" },
              { title: "Cardiac Arrhythmia Detection Using QRS Analysis", venue: "Springer SIST, ICACECS 2025. Accepted.", doi: "" },
            ].map((pub, i) => (
              <div key={i} className="border-l-2 border-primary/20 pl-4">
                <p className="text-foreground text-xs font-medium">{pub.title}</p>
                <p className="text-muted-foreground text-[10px] font-display mt-1">{pub.venue}</p>
                {pub.doi && <a href={`https://doi.org/${pub.doi}`} target="_blank" rel="noopener noreferrer" className="text-accent text-[10px] font-display hover:underline mt-0.5 inline-block">doi:{pub.doi}</a>}
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ===== CONTACT ===== */}
      <Section id="contact" className="text-center">
        <div className="glass-card p-8 md:p-10 max-w-lg mx-auto">
          <h2 className="font-display text-lg md:text-xl text-foreground mb-1 tracking-widest">CONTACT</h2>
          <div className="section-line mb-8 max-w-[200px] mx-auto" />
          <p className="text-muted-foreground text-sm leading-relaxed mb-8">Currently completing my M.S. at Stevens and actively looking for full-time AI/ML opportunities starting May 2026. Let's connect.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="mailto:aakarsh3110@gmail.com" className="inline-block font-display text-xs border border-primary/60 text-primary px-6 py-3 hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:box-glow-pink rounded">send_message()</a>
            <a href="/Aakarsh_Resume.pdf" download className="inline-block font-display text-xs border border-accent/60 text-accent px-6 py-3 hover:bg-accent hover:text-accent-foreground transition-all duration-300 hover:box-glow-cyan rounded">download_resume()</a>
          </div>
          <div className="flex justify-center items-center gap-6 mt-8">
            <a href="https://github.com/aakarsh31" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors"><GitHubIcon /></a>
            <a href="https://www.linkedin.com/in/aakarsh-reddy-991a67241/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors"><LinkedInIcon /></a>
            <a href="mailto:aakarsh3110@gmail.com" className="font-display text-[10px] text-muted-foreground hover:text-primary transition-colors">aakarsh3110@gmail.com</a>
          </div>
        </div>
        <p className="font-display text-[10px] text-muted-foreground/40 mt-16">Built by Aakarsh Reddy Thumma</p>
      </Section>
    </div>
  );
};

export default Index;
