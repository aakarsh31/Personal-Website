import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { PixelAgents } from "@/components/PixelArt";
import { AnimatedMetric } from "@/hooks/useCountUp";
import PlanetBackground from "@/components/PlanetBackground";

const LangGraphFinance = () => (
  <div className="min-h-screen relative" style={{ background: "#0a0618" }}>
    <PlanetBackground />
    <nav className="fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-md"
      style={{ borderColor: "rgba(180,120,255,0.18)", background: "rgba(10,6,24,0.78)" }}>
      <div className="container mx-auto px-6 lg:px-20 flex items-center h-14">
        <Link to="/#projects" className="font-display text-[11px] transition-colors"
          style={{ color: "rgba(200,150,255,0.5)" }}
          onMouseEnter={e => (e.currentTarget.style.color = "#ffbe3c")}
          onMouseLeave={e => (e.currentTarget.style.color = "rgba(200,150,255,0.5)")}>
          ← back to portfolio
        </Link>
      </div>
    </nav>

    <div className="container mx-auto px-6 lg:px-20 pt-28 pb-20 max-w-3xl relative z-10">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <div className="flex items-center gap-5 mb-6">
          <div className="w-20 h-20 shrink-0"><PixelAgents /></div>
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold" style={{ color: "#f0e8ff" }}>Multi-Agent Financial Analysis</h1>
            <p className="font-display text-sm mt-1" style={{ color: "rgba(255,190,60,0.7)" }}>LangGraph Pipeline</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 mb-10">
          {[{ value: "6", label: "Agent nodes" }, { value: "7", label: "Metrics computed" }, { value: "2s", label: "Avg latency" }].map((m, i) => (
            <div key={i} className="glass-card p-4 text-center">
              <AnimatedMetric value={m.value} className="font-display text-2xl font-bold gradient-text block" />
              <span className="font-display text-[10px] uppercase tracking-widest" style={{ color: "rgba(200,150,255,0.5)" }}>{m.label}</span>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }} className="space-y-8">
        <section>
          <h2 className="font-display text-lg mb-3"><span className="gradient-text">01.</span> <span style={{ color: "#f0e8ff" }}>Problem</span></h2>
          <div className="section-line mb-4" />
          <p className="text-sm leading-relaxed" style={{ color: "rgba(224,210,255,0.65)" }}>
            Financial analysis requires pulling live data, computing multiple metrics, and synthesizing insights — a complex multi-step workflow a single LLM call can't handle reliably. The goal was a modular agentic pipeline where each step is observable, typed, and independently testable.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg mb-3"><span className="gradient-text">02.</span> <span style={{ color: "#f0e8ff" }}>Approach</span></h2>
          <div className="section-line mb-4" />
          <div className="space-y-3 text-sm leading-relaxed" style={{ color: "rgba(224,210,255,0.65)" }}>
            <p>Designed a <span style={{ color: "#ffbe3c" }}>6-node StateGraph</span> using LangGraph, powered by Groq-hosted LLaMA 3.3 70B. Each agent handles one responsibility: data ingestion, metric computation, trend analysis, risk assessment, recommendation synthesis, and report formatting.</p>
            <p>Benchmarked sequential vs parallel — sequential (2.38s) beat parallel (8.62s) due to Groq API rate limiting. All 5 handoffs use <span style={{ color: "#56ffd6" }}>Pydantic structured schemas</span> for type safety.</p>
          </div>
        </section>

        <section>
          <h2 className="font-display text-lg mb-3"><span className="gradient-text">03.</span> <span style={{ color: "#f0e8ff" }}>Architecture</span></h2>
          <div className="section-line mb-4" />
          <div className="glass-card p-6 font-display text-xs leading-loose overflow-x-auto" style={{ color: "rgba(200,150,255,0.6)" }}>
            <pre>{`User Query (ticker)
    │
    ▼
┌──────────────┐     ┌──────────────┐
│  1. Data      │────▶│  2. Metrics   │
│  Ingestion    │     │  (7 KPIs)     │
│  (yfinance)   │     │  Pydantic out │
└──────────────┘     └──────┬───────┘
                            │
                    ┌───────┴───────┐
                    ▼               ▼
             ┌────────────┐  ┌────────────┐
             │ 3. Trend    │  │ 4. Risk    │
             │ Analysis    │  │ Assessment │
             └─────┬──────┘  └─────┬──────┘
                   └───────┬───────┘
                           ▼
                  ┌──────────────────┐
                  │ 5. Synthesis     │
                  │ + 6. Formatting  │
                  └────────┬─────────┘
                           │
              ┌────────────┴────────────┐
              │  FastAPI + LangSmith    │
              └─────────────────────────┘`}</pre>
          </div>
        </section>

        <section>
          <h2 className="font-display text-lg mb-3"><span className="gradient-text">04.</span> <span style={{ color: "#f0e8ff" }}>Tech Stack</span></h2>
          <div className="section-line mb-4" />
          <div className="flex flex-wrap gap-1">
            {["Python","LangGraph","LangChain","LLaMA 3.3 70B","Groq","FastAPI","yfinance","Pydantic","LangSmith"].map(t => (
              <span key={t} className="skill-chip skill-chip-amber">{t}</span>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-display text-lg mb-3"><span className="gradient-text">05.</span> <span style={{ color: "#f0e8ff" }}>Key Takeaways</span></h2>
          <div className="section-line mb-4" />
          <div className="space-y-2 text-sm leading-relaxed" style={{ color: "rgba(224,210,255,0.65)" }}>
            <p><span style={{ color: "#ffbe3c" }}>▹</span> Parallel ≠ faster when API rate limits dominate — always benchmark before assuming</p>
            <p><span style={{ color: "#ffbe3c" }}>▹</span> Context pruning (4 keys from 50+ yfinance fields) prevents token bloat without losing signal</p>
            <p><span style={{ color: "#ffbe3c" }}>▹</span> LangSmith tracing makes debugging multi-agent pipelines feasible — without it, failures are opaque</p>
          </div>
        </section>

        <div className="flex gap-4 pt-6">
          <a href="https://github.com/aakarsh31/FinanceAgent-LangGraph" target="_blank" rel="noopener noreferrer"
            className="btn-nms btn-nms-amber">↗ View Code</a>
          <Link to="/#projects" className="btn-nms btn-nms-teal">← All Projects</Link>
        </div>
      </motion.div>
    </div>
  </div>
);

export default LangGraphFinance;
