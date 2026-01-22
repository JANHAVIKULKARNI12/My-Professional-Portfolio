"use client";
import { motion } from "framer-motion";

export default function TechStack() {
  const languages = [
    { 
      name: "Python", 
      usage: 95, 
      color: "#38bdf8", 
      context: "Primary for AI/ML, Research & Core Engineering (OSS SLU, WashU)" 
    },
    { 
      name: "SQL", 
      usage: 80, 
      color: "#38bdf8", 
      context: "Big Data ETL, Database Management & Analytics (SLU ITS)" 
    },
    { 
      name: "C++ / CUDA", 
      usage: 45, 
      color: "#38bdf8", 
      context: "Low-level GPU Optimization & High-Performance Computing" 
    },
    { 
      name: "JavaScript / Java", 
      usage: 55, 
      color: "#38bdf8", 
      context: "Full-Stack AI Dashboards & Enterprise Systems" 
    }
  ];

  const matrices = [
    {
      category: "Deep Learning & AI",
      percent: 92,
      skills: ["PyTorch", "TensorFlow", "CNN", "LLM", "RAG", "HuggingFace"]
    },
    {
      category: "Ops & Infrastructure",
      percent: 85,
      skills: ["CUDA", "Docker", "FastAPI", "Kubernetes", "MLflow", "CI/CD"]
    },
    {
      category: "Networking & Security",
      percent: 88,
      skills: ["Cisco Routing", "Palo Alto", "Zero-Trust", "VLANs", "Threat Defense"]
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-24 space-y-32">
      
      {/* --- SEGMENT 1: LANGUAGE DOMINANCE (KEPT SAME) --- */}
      <section>
        <div className="flex items-center gap-4 mb-16">
          <h2 className="text-5xl font-black uppercase tracking-tighter italic text-white">
            Language <span className="text-[#38bdf8]">Dominance</span>
          </h2>
          <div className="h-[1px] flex-grow bg-white/10"></div>
        </div>

        <div className="grid gap-12 bg-white/[0.02] p-10 md:p-16 rounded-3xl border border-white/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 font-mono text-[10px] text-white/5 tracking-[1em] rotate-90 origin-bottom-right">
            EXECUTION_METRICS
          </div>

          {languages.map((lang, i) => (
            <div key={i} className="group relative">
              <div className="flex justify-between items-end mb-3">
                <div className="space-y-1">
                  <span className="text-2xl font-black italic uppercase text-white group-hover:text-[#38bdf8] transition-colors">
                    {lang.name}
                  </span>
                  <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                    {lang.context}
                  </p>
                </div>
                <span className="text-[#38bdf8] font-mono font-bold text-2xl tracking-tighter">
                  {lang.usage}%
                </span>
              </div>

              <div className="h-[2px] w-full bg-white/5 relative overflow-hidden rounded-full">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: `${lang.usage}%` }}
                  transition={{ duration: 1.5, ease: "circOut", delay: i * 0.1 }}
                  className="absolute inset-0 shadow-[0_0_15px_rgba(217,70,239,0.5)]"
                  style={{ backgroundColor: lang.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- SEGMENT 2: TECHNICAL MATRIX (NEW RADIAL PIE STYLE) --- */}
      <section>
        <div className="flex items-center gap-4 mb-16">
          <h2 className="text-5xl font-black uppercase tracking-tighter italic text-white">
            Technical <span className="text-[#38bdf8]">Matrix</span>
          </h2>
          <div className="h-[1px] flex-grow bg-white/10"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {matrices.map((box, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="bg-white/[0.02] border border-white/5 p-10 rounded-[2.5rem] transition-all duration-500 group flex flex-col items-center text-center relative"
            >
              {/* Radial Progress Chart (Pie Chart Style) */}
              <div className="relative w-36 h-36 mb-8">
                <svg className="w-full h-full transform -rotate-90">
                  <circle 
                    cx="72" cy="72" r="65" 
                    stroke="currentColor" strokeWidth="6" 
                    fill="transparent" className="text-white/5" 
                  />
                  <motion.circle
                    cx="72" cy="72" r="65" 
                    stroke="#38bdf8" strokeWidth="8" 
                    fill="transparent"
                    strokeDasharray="408"
                    initial={{ strokeDashoffset: 408 }}
                    whileInView={{ strokeDashoffset: 408 - (408 * box.percent) / 100 }}
                    transition={{ duration: 2, ease: "easeOut", delay: i * 0.2 }}
                    strokeLinecap="round"
                    className="drop-shadow-[0_0_12px_rgba(217,70,239,0.6)]"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-black text-white">{box.percent}%</span>
                  <span className="text-[7px] font-mono text-gray-500 tracking-[0.2em] uppercase">Level</span>
                </div>
              </div>

              <h4 className="font-black text-lg mb-6 italic uppercase text-white group-hover:text-[#38bdf8] transition-colors">
                {box.category}
              </h4>
              
              <div className="flex flex-wrap justify-center gap-2">
                {box.skills.map((skill) => (
                  <span 
                    key={skill} 
                    className="text-[9px] font-mono border border-white/10 px-3 py-1.5 rounded-full bg-white/5 text-gray-400 group-hover:text-white group-hover:border-[#38bdf8]/40 transition-all"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}