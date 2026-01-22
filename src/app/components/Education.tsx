"use client";
import { motion } from "framer-motion";

export default function Education() {
  const degrees = [
    {
      school: "Saint Louis University",
      degree: "Master of Science in Artificial Intelligence",
      duration: "2023 — 2025",
      gpa: "4.0 / 4.0",
      details: "Specialization in Deep Learning & LLM Architectures. Research in Multimodal Models."
    },
    {
      school: "A.P. Shah Institute of Technology",
      degree: "Bachelor of Engineering in IT",
      duration: "2019 — 2023",
      gpa: "9.86 / 10",
      details: "Ranked in top percentile. Focused on System Architecture and Information Security."
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-20 border-t border-white/10">
      <h2 className="text-4xl font-black uppercase tracking-tighter italic text-white mb-12">
        Academic <span className="text-[#38bdf8]">Core</span>
      </h2>
      <div className="grid md:grid-cols-2 gap-8">
        {degrees.map((edu, i) => (
          <div key={i} className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:border-[#38bdf8]/50 transition-all">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-2xl font-bold text-white">{edu.school}</h3>
              <span className="text-[#38bdf8] font-mono text-xs">{edu.duration}</span>
            </div>
            <p className="text-[#38bdf8] font-bold mb-2">{edu.degree}</p>
            <p className="text-gray-400 text-sm mb-4">{edu.details}</p>
            <div className="pt-4 border-t border-white/5 flex items-center gap-2">
              <span className="text-xs font-mono text-gray-500 uppercase">GPA:</span>
              <span className="text-white font-bold">{edu.gpa}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}