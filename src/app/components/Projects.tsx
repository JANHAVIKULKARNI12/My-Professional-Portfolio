"use client";
import { motion } from "framer-motion";

export default function Projects() {
  const projects = [
    {
      title: "LLM Academic Advisor",
      tech: ["LangChain", "OpenAI", "FAISS"],
      result: "90% Relevance",
      desc: "RAG-based assistant with memory and FastAPI-backed APIs, reducing repetitive queries by 40%."
    },
    {
      title: "Homelessness Prevention",
      tech: ["Scikit-learn", "Flask", "Pandas"],
      result: "88% Accuracy",
      desc: "Random Forest model predicting risk from socio-economic indicators with a conversational UI."
    },
    {
      title: "Student Monitoring System",
      tech: ["Python", "OpenCV", "Docker"],
      result: "Real-time AI",
      desc: "Face recognition + ID verification system using Haar Cascades with Dockerized CI/CD pipelines."
    },
    {
      title: "Breast Cancer Detection",
      tech: ["TensorFlow", "Keras", "OpenCV"],
      result: "95% Accuracy",
      desc: "CNN-based diagnostic model achieving 95%+ precision for benign vs malignant classification."
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="section-title"
      >
        Technical <span className="text-accent">Projects</span>
      </motion.h2>

      {/* grid-cols-4 forces the left-to-right alignment for all projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {projects.map((project, index) => (
          <motion.div 
            key={index} 
            whileHover={{ y: -10, borderColor: "rgba(217, 70, 239, 0.5)" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-card flex flex-col justify-between border-b-2 border-transparent group"
          >
            <div>
              <div className="flex justify-between items-start mb-6">
                <div className="flex flex-wrap gap-1">
                  {project.tech.map((t, i) => (
                    <span key={i} className="tech-tag text-[9px]">{t}</span>
                  ))}
                </div>
                <span className="text-accent font-black text-[10px] bg-accent/10 px-2 py-1 rounded">
                  {project.result}
                </span>
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors leading-tight">
                {project.title}
              </h3>
              <p className="text-gray-500 text-xs leading-relaxed">
                {project.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}