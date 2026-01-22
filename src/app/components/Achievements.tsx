"use client";
import { motion } from "framer-motion";
import { ExternalLink, Trophy, Award, GraduationCap } from "lucide-react";

export default function Achievements() {
  const honors = [
    {
      title: "AI/ML Hackathon Finalist",
      org: "Global AI Tech Series",
      date: "2024",
      icon: <Trophy className="w-8 h-8 text-[#38bdf8]" />,
      desc: "Ranked in top 5% for developing an end-to-end predictive model under a 48-hour high-pressure sprint."
    },
    {
      title: "Open-Source Contributor",
      org: "Responsible AI Initiative",
      date: "2025",
      icon: <Award className="w-8 h-8 text-[#38bdf8]" />,
      desc: "Developed SHAP-based interpretability modules for transparent machine learning workflows."
    },
    {
      title: "Academic Gold Medalist",
      org: "Undergraduate Excellence",
      date: "2023",
      icon: <GraduationCap className="w-8 h-8 text-[#38bdf8]" />,
      desc: "Awarded for achieving a 9.86/10 CGPA, the highest in the Information Technology department."
    }
  ];

  const linkedinCertLink = "https://www.linkedin.com/in/janhavi-kulkarni-63b2ab1b8/details/certifications/?profileUrn=urn:li:fsd_profile:ACoAADKWz88BqGclgK14_Nbmof3-1sFvvXtiHiQ/";

  return (
    <section className="max-w-7xl mx-auto px-6 py-24 border-t border-white/5">
      <div className="flex items-center gap-6 mb-20">
        <h2 className="text-6xl font-black uppercase tracking-tighter italic text-white">
          System <span className="text-[#38bdf8]">Honors</span>
        </h2>
        <div className="h-[2px] flex-grow bg-white/10"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Achievements List */}
        <div className="space-y-8">
          {honors.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ x: 10 }}
              className="bg-white/[0.02] border border-white/5 p-8 rounded-[2rem] flex gap-6 items-start group hover:border-[#38bdf8]/30 transition-all"
            >
              <div className="p-4 bg-[#38bdf8]/10 rounded-2xl group-hover:bg-[#38bdf8]/20 transition-colors">
                {item.icon}
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <h4 className="text-2xl font-black text-white uppercase italic tracking-tight">{item.title}</h4>
                  <span className="text-[#38bdf8] font-mono text-sm tracking-widest">{item.date}</span>
                </div>
                <p className="text-[#38bdf8] font-mono text-xs uppercase mb-3 tracking-widest">{item.org}</p>
                <p className="text-gray-400 text-lg leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Verification Vault (The LinkedIn Link) */}
        <div className="bg-gradient-to-br from-[#38bdf8]/10 to-transparent border border-[#38bdf8]/20 p-12 rounded-[3rem] flex flex-col justify-between relative overflow-hidden">
          <div className="relative z-10">
            <h4 className="text-xs font-mono text-[#38bdf8] uppercase tracking-[0.5em] mb-10 italic">Verification_Vault</h4>
            <h3 className="text-4xl font-black text-white mb-6 uppercase italic leading-tight">
              Professional <br /> Accreditation
            </h3>
            <p className="text-xl text-gray-400 mb-10 leading-relaxed">
              Verified certifications in <span className="text-white">Deep Learning</span>, 
              <span className="text-white"> Cisco Networking</span>, and 
              <span className="text-white"> Cybersecurity Analysis</span>.
            </p>
            
            <div className="flex flex-wrap gap-3 mb-12">
              {["CCNA", "Palo Alto", "AWS ML", "NVIDIA CUDA"].map(cert => (
                <span key={cert} className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm font-mono text-gray-300">
                  {cert}
                </span>
              ))}
            </div>
          </div>

          <motion.a 
            href={linkedinCertLink}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group relative z-10 flex items-center justify-between bg-white text-black px-10 py-6 rounded-2xl font-black uppercase tracking-tighter hover:bg-[#38bdf8] hover:text-white transition-all duration-300 text-xl"
          >
            <span>Verify on LinkedIn</span>
            <ExternalLink className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </motion.a>

          {/* Abstract BG Decor */}
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-[#38bdf8]/5 rounded-full blur-[100px]" />
        </div>
      </div>
    </section>
  );
}