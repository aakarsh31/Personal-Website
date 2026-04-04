import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { PixelRAG } from "@/components/PixelArt";
import { AnimatedMetric } from "@/hooks/useCountUp";
import PlanetBackground from "@/components/PlanetBackground";

const RAGChatbot = () => (
  <div className="min-h-screen relative" style={{ background: "#0a0618" }}>
    <PlanetBackground />
    <nav className="fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-md"
      style={{ borderColor: "rgba(180,120,255,0.18)", background: "rgba(10,6,24,0.78)" }}>
      <div className="container mx-auto px-6 lg:px-20 flex items-center h-14">
        <Link to="/#projects" className="font-display text-[11px] transition-colors"
          style={{ color: "rgba(200,150,255,0.5)" }}
          onMouseEnter={e => (e.currentTarget.style.color = "#ff6ef7")}
          onMouseLeave={e => (e.currentTarget.style.color = "rgba(200,150,255,0.5)")}>
          ← back to portfolio
        </Link>
      </div>
    </nav>

    <div className="container mx-auto px-6 lg:px-20 pt-28 pb-20 max-w-3xl relative z-10">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <div className="flex items-center gap-5 mb-6">
          <div className="w-20 h-20 shrink-0"><PixelRAG /></div>
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold" style={{ color: "#f0e8ff" }}>RAG Medical Chatbot</h1>
            <p className="font-display text-sm mt-1" style={{ color: "rgba(255,110,247,0.6)" }}>End-to-End Production Pipeline</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 mb-10">
          {[{ value: "+30%", label: "Context recall" }, { value: "+15%", label: "Faithfulness" }, { value: "100%", label: "CI/CD automated" }].map((m, i) => (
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
            LLMs hallucinate medical information — dangerous in healthcare. The goal was to build a chatbot that grounds every answer in retrieved clinical literature, with measurable faithfulness guarantees and a production-ready deployment pipeline.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg mb-3"><span className="gradient-text">02.</span> <span style={{ color: "#f0e8ff" }}>Approach</span></h2>
          <div className="section-line mb-4" />
          <div className="space-y-3 text-sm leading-relaxed" style={{ color: "rgba(224,210,255,0.65)" }}>
            <p>Built a <span style={{ color: "#56ffd6" }}>hybrid retrieval system</span> combining BM25 keyword search with dense vector search (Pinecone), topped with a <span style={{ color: "#ff6ef7" }}>cross-encoder reranker</span>. GPT-4o answers only from retrieved context.</p>
            <p>Added UUID-based session memory, evaluated with <span style={{ color: "#56ffd6" }}>RAGAS</span> (faithfulness, context recall, answer relevancy), and deployed via a fully automated Docker → GitHub Actions → AWS EC2/ECR pipeline.</p>
          </div>
        </section>

        <section>
          <h2 className="font-display text-lg mb-3"><span className="gradient-text">03.</span> <span style={{ color: "#f0e8ff" }}>Architecture</span></h2>
          <div className="section-line mb-4" />
          <div className="glass-card p-6 font-display text-xs leading-loose overflow-x-auto" style={{ color: "rgba(200,150,255,0.6)" }}>
            <pre>{`User Query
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
                              └──────────────────┘`}</pre>
          </div>
        </section>

        <section>
          <h2 className="font-display text-lg mb-3"><span className="gradient-text">04.</span> <span style={{ color: "#f0e8ff" }}>Tech Stack</span></h2>
          <div className="section-line mb-4" />
          <div className="flex flex-wrap gap-1">
            {["Python","LangChain","GPT-4o","Pinecone","Flask","Streamlit","Docker","AWS EC2","AWS ECR","GitHub Actions","RAGAS"].map(t => (
              <span key={t} className="skill-chip skill-chip-magenta">{t}</span>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-display text-lg mb-3"><span className="gradient-text">05.</span> <span style={{ color: "#f0e8ff" }}>Key Takeaways</span></h2>
          <div className="section-line mb-4" />
          <div className="space-y-2 text-sm leading-relaxed" style={{ color: "rgba(224,210,255,0.65)" }}>
            <p><span style={{ color: "#ff6ef7" }}>▹</span> Hybrid search (BM25 + dense) consistently outperforms either alone — especially for medical terminology</p>
            <p><span style={{ color: "#ff6ef7" }}>▹</span> Cross-encoder reranking was the single biggest quality lever (+30% context recall)</p>
            <p><span style={{ color: "#ff6ef7" }}>▹</span> RAGAS evaluation catches hallucination drift that manual testing misses</p>
          </div>
        </section>

        <div className="flex gap-4 pt-6">
          <a href="https://github.com/aakarsh31/E2E-Medical-Chatbot" target="_blank" rel="noopener noreferrer"
            className="btn-nms btn-nms-magenta">↗ View Code</a>
          <Link to="/#projects" className="btn-nms btn-nms-teal">← All Projects</Link>
        </div>
      </motion.div>
    </div>
  </div>
);

export default RAGChatbot;
