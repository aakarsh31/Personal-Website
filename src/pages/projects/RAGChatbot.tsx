import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { PixelRAG } from "@/components/PixelArt";
import { AnimatedMetric } from "@/hooks/useCountUp";

const RAGChatbot = () => (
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
          <div className="w-20 h-20 shrink-0"><PixelRAG /></div>
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">RAG Medical Chatbot</h1>
            <p className="font-display text-sm text-accent/60 mt-1">End-to-End Production Pipeline</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-10">
          {[
            { value: "+30%", label: "Context recall" },
            { value: "+15%", label: "Faithfulness" },
            { value: "100%", label: "CI/CD automated" },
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
            LLMs hallucinate medical information — dangerous in healthcare. The goal was to build a chatbot that grounds every answer in retrieved clinical literature, with measurable faithfulness guarantees and a production-ready deployment pipeline.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg text-foreground mb-3"><span className="gradient-text">02.</span> Approach</h2>
          <div className="section-line mb-4" />
          <div className="text-muted-foreground text-sm leading-relaxed space-y-3">
            <p>
              Built a <span className="text-primary">hybrid retrieval system</span> combining BM25 keyword search with dense vector search (Pinecone), topped with a <span className="text-accent">cross-encoder reranker</span> for precision. The system uses GPT-4o with strict prompt engineering to answer only from retrieved context.
            </p>
            <p>
              Added UUID-based session memory for multi-turn conversations, evaluated everything with <span className="text-primary">RAGAS</span> (faithfulness, context recall, answer relevancy), and deployed via a fully automated Docker → GitHub Actions → AWS EC2/ECR pipeline.
            </p>
          </div>
        </section>

        <section>
          <h2 className="font-display text-lg text-foreground mb-3"><span className="gradient-text">03.</span> Architecture</h2>
          <div className="section-line mb-4" />
          <div className="glass-card p-6 font-display text-xs text-muted-foreground leading-loose">
            <pre className="overflow-x-auto">{`User Query
    │
    ├──▶ BM25 (keyword)  ──┐
    │                       ├──▶ Cross-Encoder Reranker
    └──▶ Pinecone (dense) ──┘           │
                                        ▼
                              ┌──────────────────┐
                              │ GPT-4o + Context  │
                              │ (grounded answer) │
                              └────────┬─────────┘
                                       │
                              Session Memory (UUID)
                                       │
                              ┌────────┴─────────┐
                              │  Flask + Streamlit │
                              │  Docker → AWS EC2  │
                              │  GitHub Actions CI │
                              └──────────────────┘`}</pre>
          </div>
        </section>

        <section>
          <h2 className="font-display text-lg text-foreground mb-3"><span className="gradient-text">04.</span> Tech Stack</h2>
          <div className="section-line mb-4" />
          <div className="flex flex-wrap gap-2">
            {["Python", "LangChain", "GPT-4o", "Pinecone", "Flask", "Streamlit", "Docker", "AWS EC2", "AWS ECR", "GitHub Actions", "RAGAS"].map(t => (
              <span key={t} className="font-display text-[11px] px-3 py-1.5 border border-border/60 text-muted-foreground rounded">{t}</span>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-display text-lg text-foreground mb-3"><span className="gradient-text">05.</span> Key Takeaways</h2>
          <div className="section-line mb-4" />
          <div className="text-muted-foreground text-sm leading-relaxed space-y-2">
            <p>▹ Hybrid search (BM25 + dense) consistently outperforms either alone — especially for medical terminology</p>
            <p>▹ Cross-encoder reranking was the single biggest quality lever (+30% context recall)</p>
            <p>▹ RAGAS evaluation catches hallucination drift that manual testing misses</p>
          </div>
        </section>

        <div className="flex gap-4 pt-6">
          <a href="https://github.com/aakarsh31/rag-medical-chatbot" target="_blank" rel="noopener noreferrer"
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

export default RAGChatbot;
