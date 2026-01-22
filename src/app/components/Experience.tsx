"use client";
import { motion } from "framer-motion";

export default function Experience() {
  const experiences = [
    {
      company: "OSS SLU (Open Source @ Saint Louis University)",
      role: "AI Software Developer",
      year: "2025 - Present",
      metric: "PIPELINE_STABILITY",
      percent: 98,
      points: [
        "Architected **LLM-focused data pipelines** processing 100K+ text samples with scalable filtering and automated quality checks.",
        "Engineered automated **evaluation frameworks** utilizing BLEU and ROUGE to benchmark model performance.",
        "Integrated generative AI capabilities into open-source tooling focusing on **API reliability and agentic autonomy**."
      ]
    },
    {
      company: "Washington University in St. Louis",
      role: "Research Assistant - Radiation Dosimetry",
      year: "2025",
      metric: "LATENCY_REDUCTION",
      percent: 40,
      points: [
        "Slashed inference runtime by **40%** for multimodal models on **75K+ DICOM records** through optimized batch handling.",
        "Boosted prediction stability **50%** via signal-processing integration and **GPU-accelerated data loaders**.",
        "Designed reproducible ML pipelines using **TensorFlow and PyTorch** to support clinical research accuracy."
      ]
    },
    {
      company: "Saint Louis University (ITS)",
      role: "Data Science & Analytics Intern",
      year: "2024",
      metric: "DATA_AUTOMATION",
      percent: 60,
      points: [
        "Automated preprocessing for **500GB+ datasets**, reducing manual cleaning by **60%** and accelerating ML readiness.",
        "Migrated pipelines to **cloud-based infrastructure**, cutting query latency by 20% for scalable GPU workloads.",
        "Built reusable **ETL workflows** with metadata tagging, cutting migration downtime by 45%."
      ]
    },
    {
      company: "CISCO Networking Academy",
      role: "Network Infrastructure Associate",
      year: "2021 - 2022",
      metric: "SYSTEM_UPTIME",
      percent: 100,
      points: [
        "Supported enterprise-scale network infrastructure, assisting with **secure configuration and performance monitoring**.",
        "Performed network diagnostics and incident triaging, contributing to **improved system uptime**.",
        "Applied **security best practices** across network components in collaboration with senior engineering teams."
      ]
    },
    {
      company: "AICTE & Palo Alto Networks",
      role: "Cybersecurity Analyst",
      year: "2020",
      metric: "RISK_MITIGATION",
      percent: 100,
      points: [
        "Conducted **system-level security assessments** and vulnerability analysis to identify misconfigurations.",
        "Supported security monitoring and **system hardening**, contributing to improved stability and risk reduction.",
        "Assisted in incident response and **compliance-aligned workflows** within established governance standards."
      ]
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <div className="flex items-center gap-4 mb-16">
        <h2 className="text-5xl font-black uppercase tracking-tighter italic text-white">
          Professional <span className="text-accent">Execution</span>
        </h2>
        <div className="h-[1px] flex-grow bg-white/10"></div>
      </div>

      <div className="grid gap-10">
        {experiences.map((exp, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card flex flex-col md:flex-row items-center gap-10 group relative border-l-2 border-transparent hover:border-accent transition-all duration-500 bg-white/[0.02] p-8 rounded-2xl border border-white/5"
          >
            {/* Year Stamp */}
            <div className="absolute top-4 right-8 text-[9px] font-mono text-gray-600 tracking-[0.4em]">
              LOG_ENTRY_{exp.year.replace(/\s/g, '')}
            </div>

            <div className="flex-grow pt-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
                <span className="text-accent font-mono text-[10px] tracking-widest uppercase">
                  {exp.company}
                </span>
              </div>
              <h3 className="text-3xl font-black text-white group-hover:text-accent transition-colors mb-6">
                {exp.role}
              </h3>

              <ul className="space-y-4 max-w-3xl">
                {exp.points.map((p, idx) => (
                  <li key={idx} className="text-gray-400 text-sm flex gap-3 leading-relaxed">
                    <span className="text-accent/50 font-bold">//</span>
                    <span dangerouslySetInnerHTML={{ __html: p.replace(/\*\*(.*?)\*\*/g, '<b class="text-white font-bold">$1</b>') }} />
                  </li>
                ))}
              </ul>
            </div>

            {/* Performance Circular Gauge */}
            <div className="relative flex flex-col items-center justify-center min-w-[180px] bg-white/[0.03] p-8 rounded-2xl border border-white/5">
              <svg className="w-24 h-24 transform -rotate-90">
                <circle cx="48" cy="48" r="42" stroke="currentColor" strokeWidth="5" fill="transparent" className="text-white/5" />
                <motion.circle
                  cx="48" cy="48" r="42" stroke="currentColor" strokeWidth="5" fill="transparent"
                  strokeDasharray="263.8"
                  initial={{ strokeDashoffset: 263.8 }}
                  whileInView={{ strokeDashoffset: 263.8 - (263.8 * exp.percent) / 100 }}
                  transition={{ duration: 1.8, ease: "circOut" }}
                  className="text-accent"
                />
              </svg>
              <div className="absolute top-14 flex flex-col items-center justify-center">
                <span className="text-lg font-black text-white italic">{exp.percent}%</span>
              </div>
              <p className="mt-4 text-[8px] font-mono text-gray-500 uppercase tracking-widest text-center leading-tight">
                {exp.metric.replace('_', ' ')}
              </p>
              <div className="mt-2 text-[7px] text-accent/40 font-mono">STATUS: VERIFIED</div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}