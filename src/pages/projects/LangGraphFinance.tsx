import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { PixelAgents } from "@/components/PixelArt";
import { AnimatedMetric } from "@/hooks/useCountUp";

const LangGraphFinance = () => (
  <div className="min-h-screen bg-background relative">
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/30 backdrop-blur-md bg-background/60">
      <div className="container mx-auto px-6 lg:px-20 flex items-center h-14">
        <Link to="/#projects" className="font-display text-[11px] text-muted-foreground hover:text-primary transition-colors">
          ← back to portfolio
        </Link>
      </div>
    </nav>

    <div className="container mx-auto px-6 lg:px-20 pt-28 pb-20 max-w-3xl">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <div className="flex items-center gap-5 mb-6">
          <div className="w-20 h-20 shrink-0"><PixelAgents /></div>
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">Multi-Agent Financial Analysis</h1>
            <p className="font-display text-sm text-accent/60 mt-1">LangGraph Pipeline</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-10">
          {[
            { value: "6", label: "Agent nodes" },
            { value: "7", label: "Metrics computed" },
            { value: "2s", label: "Avg latency" },
          ].map((m, i) => (
            <div key={i} className="glass-card p-4 text-center">
              <AnimatedMetric value={m.value} className="font-display text-2xl font-bold gradient-text block" />
              <span className="font-display text-[10px] text-muted-foreground uppercase tracking-widest">{m.label}</span>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }} className="space-y-8">
        <section>
          <h2 className="font-display text-lg text-foreground mb-3"><span className="gradient-text">01.</span> Problem</h2>
          <div className="section-line mb-4" />
          <p className="text-muted-foreground text-sm leading-relaxed">
            Financial analysis requires pulling live data, computing multiple metrics, and synthesizing insights — a complex multi-step workflow that a single LLM call can't handle reliably. The goal was to build a modular agentic pipeline where each step is observable, typed, and independently testable.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg text-foreground mb-3"><span className="gradient-text">02.</span> Approach</h2>
          <div className="section-line mb-4" />
          <div className="text-muted-foreground text-sm leading-relaxed space-y-3">
            <p>
              Designed a <span className="text-primary">6-node StateGraph</span> using LangGraph, powered by Groq-hosted LLaMA 3.3 70B. Each agent handles one responsibility: data ingestion, metric computation, trend analysis, risk assessment, recommendation synthesis, and report formatting.
            </p>
            <p>
              Benchmarked sequential vs parallel execution across 15 runs — sequential (2.38s) beat parallel (8.62s) due to Groq API rate limiting, a counterintuitive result that justified the architecture choice with data. All 5 agent handoffs use <span className="text-accent">Pydantic structured schemas</span> for type safety.
            </p>
          </div>
        </section>

        <section>
          <h2 className="font-display text-lg text-foreground mb-3"><span className="gradient-text">03.</span> Architecture</h2>
          <div className="section-line mb-4" />
          <div className="glass-card p-6 font-display text-xs text-muted-foreground leading-loose">
            <pre className="overflow-x-auto">{`User Query (ticker)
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
              │  (per-agent observability)│
              └─────────────────────────┘`}</pre>
          </div>
        </section>

        <section>
          <h2 className="font-display text-lg text-foreground mb-3"><span className="gradient-text">04.</span> Tech Stack</h2>
          <div className="section-line mb-4" />
          <div className="flex flex-wrap gap-2">
            {["Python", "LangGraph", "LangChain", "LLaMA 3.3 70B", "Groq", "FastAPI", "yfinance", "Pydantic", "LangSmith"].map(t => (
              <span key={t} className="font-display text-[11px] px-3 py-1.5 border border-border/60 text-muted-foreground rounded">{t}</span>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-display text-lg text-foreground mb-3"><span className="gradient-text">05.</span> Key Takeaways</h2>
          <div className="section-line mb-4" />
          <div className="text-muted-foreground text-sm leading-relaxed space-y-2">
            <p>▹ Parallel ≠ faster when API rate limits dominate — always benchmark before assuming</p>
            <p>▹ Context pruning (4 keys from 50+ yfinance fields) prevents token bloat without losing signal</p>
            <p>▹ LangSmith tracing makes debugging multi-agent pipelines feasible — without it, failures are opaque</p>
          </div>
        </section>

        <div className="flex gap-4 pt-6">
          <a href="https://github.com/aakarsh31/langgraph-financial-analysis" target="_blank" rel="noopener noreferrer"
            className="font-display text-xs border border-accent/60 text-accent px-5 py-2.5 hover:bg-accent hover:text-accent-foreground transition-all duration-300 rounded">
            ↗ View Code
          </a>
          <Link to="/#projects"
            className="font-display text-xs border border-border text-muted-foreground px-5 py-2.5 hover:border-primary hover:text-primary transition-all duration-300 rounded">
            ← All Projects
          </Link>
        </div>
      </motion.div>
    </div>
  </div>
);

export default LangGraphFinance;
