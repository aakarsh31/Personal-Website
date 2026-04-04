import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { PixelBrain } from "@/components/PixelArt";
import { AnimatedMetric } from "@/hooks/useCountUp";
import PlanetBackground from "@/components/PlanetBackground";

const ClinicalLLM = () => (
  <div className="min-h-screen relative" style={{ background: "#0a0618" }}>
    <PlanetBackground />
    <nav className="fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-md"
      style={{ borderColor: "rgba(180,120,255,0.18)", background: "rgba(10,6,24,0.78)" }}>
      <div className="container mx-auto px-6 lg:px-20 flex items-center h-14">
        <Link to="/#projects" className="font-display text-[11px] transition-colors"
          style={{ color: "rgba(200,150,255,0.5)" }}
          onMouseEnter={e => (e.currentTarget.style.color = "#56ffd6")}
          onMouseLeave={e => (e.currentTarget.style.color = "rgba(200,150,255,0.5)")}>
          ← back to portfolio
        </Link>
      </div>
    </nav>

    <div className="container mx-auto px-6 lg:px-20 pt-28 pb-20 max-w-3xl relative z-10">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <div className="flex items-center gap-5 mb-6">
          <div className="w-20 h-20 shrink-0"><PixelBrain /></div>
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold" style={{ color: "#f0e8ff" }}>Clinical LLM Fine-Tuning</h1>
            <p className="font-display text-sm mt-1" style={{ color: "rgba(86,255,214,0.6)" }}>QLoRA Ablation Study</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-10">
          {[{ value: "6x", label: "Accuracy gain" }, { value: "27%", label: "Latency reduction" }, { value: "59%", label: "Final accuracy" }].map((m, i) => (
            <div key={i} className="glass-card p-4 text-center">
              <AnimatedMetric value={m.value} className="font-display text-2xl font-bold gradient-text block" />
              <span className="font-display text-[10px] uppercase tracking-widest" style={{ color: "rgba(200,150,255,0.5)" }}>{m.label}</span>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }} className="space-y-8">
        {[
          { num: "01", title: "Problem", body: "General-purpose LLMs perform poorly on specialized medical question answering. The base Llama 3.2 3B model achieved only ~10% accuracy on the MedQA benchmark — essentially random chance for a 4-option MCQ task. The goal was to dramatically improve medical reasoning without the compute cost of full fine-tuning." },
          { num: "02", title: "Approach", body: "Used QLoRA (Quantized Low-Rank Adaptation) via Unsloth to fine-tune on 2,500 MedQA samples. The key contribution was a systematic LoRA rank ablation study across r=4, 8, 16, and 32 — tracking each configuration on WandB for training loss, validation accuracy, and inference latency. At r=32, the model hit 59.2% accuracy — a 6x improvement. 4-bit quantization delivered 27% lower latency with negligible accuracy loss." },
        ].map((s, i) => (
          <section key={i}>
            <h2 className="font-display text-lg mb-3">
              <span className="gradient-text">{s.num}.</span>{" "}
              <span style={{ color: "#f0e8ff" }}>{s.title}</span>
            </h2>
            <div className="section-line mb-4" />
            <p className="text-sm leading-relaxed" style={{ color: "rgba(224,210,255,0.65)" }}>{s.body}</p>
          </section>
        ))}

        <section>
          <h2 className="font-display text-lg mb-3">
            <span className="gradient-text">03.</span>{" "}
            <span style={{ color: "#f0e8ff" }}>Architecture</span>
          </h2>
          <div className="section-line mb-4" />
          <div className="glass-card p-6 font-display text-xs leading-loose overflow-x-auto" style={{ color: "rgba(200,150,255,0.6)" }}>
            <pre>{`MedQA Dataset (2,500 samples)
    │
    ▼
┌─────────────────────────┐
│  Llama 3.2 3B Instruct  │
│  + QLoRA (Unsloth)      │
│  r = {4, 8, 16, 32}     │
└────────────┬────────────┘
             │
    ┌────────┴────────┐
    ▼                 ▼
 fp16 merge      4-bit quant
 (0.583s)        (0.458s)
    │                 │
    ▼                 ▼
┌─────────────────────────┐
│  FastAPI REST Service    │
│  + Gradio Demo (HF)     │
│  + Docker Container      │
└─────────────────────────┘`}</pre>
          </div>
        </section>

        <section>
          <h2 className="font-display text-lg mb-3">
            <span className="gradient-text">04.</span>{" "}
            <span style={{ color: "#f0e8ff" }}>Tech Stack</span>
          </h2>
          <div className="section-line mb-4" />
          <div className="flex flex-wrap gap-2">
            {["Python","QLoRA","Unsloth","PEFT","TRL","HuggingFace","FastAPI","Docker","Gradio","WandB"].map(t => (
              <span key={t} className="skill-chip skill-chip-teal">{t}</span>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-display text-lg mb-3">
            <span className="gradient-text">05.</span>{" "}
            <span style={{ color: "#f0e8ff" }}>Key Takeaways</span>
          </h2>
          <div className="section-line mb-4" />
          <div className="space-y-2 text-sm leading-relaxed" style={{ color: "rgba(224,210,255,0.65)" }}>
            <p><span style={{ color: "#56ffd6" }}>▹</span> LoRA rank has diminishing returns — r=16→32 gained only 3% accuracy while doubling trainable params</p>
            <p><span style={{ color: "#56ffd6" }}>▹</span> 4-bit quantization is production-ready for this model size with virtually no accuracy trade-off</p>
            <p><span style={{ color: "#56ffd6" }}>▹</span> Systematic ablation studies are worth the compute — they produce defensible deployment decisions</p>
          </div>
        </section>

        <div className="flex gap-4 pt-6">
          <a href="https://github.com/aakarsh31/qlora-llm-finetuning" target="_blank" rel="noopener noreferrer"
            className="btn-nms btn-nms-teal">↗ View Code</a>
          <Link to="/#projects" className="btn-nms btn-nms-magenta">← All Projects</Link>
        </div>
      </motion.div>
    </div>
  </div>
);

export default ClinicalLLM;
