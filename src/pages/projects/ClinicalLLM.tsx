import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { PixelBrain } from "@/components/PixelArt";
import { AnimatedMetric } from "@/hooks/useCountUp";

const ClinicalLLM = () => (
  <div className="min-h-screen bg-background relative">
    {/* Back nav */}
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/30 backdrop-blur-md bg-background/60">
      <div className="container mx-auto px-6 lg:px-20 flex items-center h-14">
        <Link to="/#projects" className="font-display text-[11px] text-muted-foreground hover:text-primary transition-colors">
          ← back to portfolio
        </Link>
      </div>
    </nav>

    <div className="container mx-auto px-6 lg:px-20 pt-28 pb-20 max-w-3xl">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <div className="flex items-center gap-5 mb-6">
          <div className="w-20 h-20 shrink-0"><PixelBrain /></div>
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">Clinical LLM Fine-Tuning</h1>
            <p className="font-display text-sm text-accent/60 mt-1">QLoRA Ablation Study</p>
          </div>
        </div>

        {/* Metrics row */}
        <div className="grid grid-cols-3 gap-4 mb-10">
          {[
            { value: "6x", label: "Accuracy gain" },
            { value: "27%", label: "Latency reduction" },
            { value: "59%", label: "Final accuracy" },
          ].map((m, i) => (
            <div key={i} className="glass-card p-4 text-center">
              <AnimatedMetric value={m.value} className="font-display text-2xl font-bold gradient-text block" />
              <span className="font-display text-[10px] text-muted-foreground uppercase tracking-widest">{m.label}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Content */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }} className="space-y-8">
        <section>
          <h2 className="font-display text-lg text-foreground mb-3"><span className="gradient-text">01.</span> Problem</h2>
          <div className="section-line mb-4" />
          <p className="text-muted-foreground text-sm leading-relaxed">
            General-purpose LLMs perform poorly on specialized medical question answering. The base Llama 3.2 3B model achieved only ~10% accuracy on the MedQA benchmark — essentially random chance for a 4-option MCQ task. The goal was to dramatically improve medical reasoning without the compute cost of full fine-tuning.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg text-foreground mb-3"><span className="gradient-text">02.</span> Approach</h2>
          <div className="section-line mb-4" />
          <div className="text-muted-foreground text-sm leading-relaxed space-y-3">
            <p>
              Used <span className="text-primary">QLoRA</span> (Quantized Low-Rank Adaptation) via Unsloth to fine-tune on 2,500 MedQA samples. The key contribution was a systematic <span className="text-accent">LoRA rank ablation study</span> across r=4, 8, 16, and 32 — tracking each configuration on WandB for training loss, validation accuracy, and inference latency.
            </p>
            <p>
              At r=32, the model hit 59.2% accuracy — a 6x improvement. I then benchmarked 4-bit vs fp16 quantization on the merged model. The 4-bit variant delivered 27% lower latency (0.458s vs 0.583s per query) with negligible accuracy loss, making it production-viable.
            </p>
          </div>
        </section>

        <section>
          <h2 className="font-display text-lg text-foreground mb-3"><span className="gradient-text">03.</span> Architecture</h2>
          <div className="section-line mb-4" />
          <div className="glass-card p-6 font-display text-xs text-muted-foreground leading-loose">
            <pre className="overflow-x-auto">{`MedQA Dataset (2,500 samples)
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
          <h2 className="font-display text-lg text-foreground mb-3"><span className="gradient-text">04.</span> Tech Stack</h2>
          <div className="section-line mb-4" />
          <div className="flex flex-wrap gap-2">
            {["Python", "QLoRA", "Unsloth", "PEFT", "TRL", "HuggingFace", "FastAPI", "Docker", "Gradio", "WandB"].map(t => (
              <span key={t} className="font-display text-[11px] px-3 py-1.5 border border-border/60 text-muted-foreground rounded">{t}</span>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-display text-lg text-foreground mb-3"><span className="gradient-text">05.</span> Key Takeaways</h2>
          <div className="section-line mb-4" />
          <div className="text-muted-foreground text-sm leading-relaxed space-y-2">
            <p>▹ LoRA rank has diminishing returns — r=16→32 gained only 3% accuracy while doubling trainable params</p>
            <p>▹ 4-bit quantization is production-ready for this model size with virtually no accuracy trade-off</p>
            <p>▹ Systematic ablation studies are worth the compute — they produce defensible deployment decisions</p>
          </div>
        </section>

        <div className="flex gap-4 pt-6">
          <a href="https://github.com/aakarsh31/clinical-llm-finetuning" target="_blank" rel="noopener noreferrer"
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

export default ClinicalLLM;
