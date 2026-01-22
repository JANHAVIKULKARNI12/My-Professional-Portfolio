"use client"; // Required for the onClick scroll function
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import TechStack from './components/TechStack';
import Education from './components/Education';
import Achievements from './components/Achievements';
import Chatbot from './components/Chatbot';

export default function Home() {
  // Function to handle the smooth scroll
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="min-h-screen bg-[#0b0b0f] text-white">
      {/* 1. Header Navigation - Multi-feature bar */}
      <nav className="p-8 flex justify-between items-center sticky top-0 bg-[#0b0b0f]/90 backdrop-blur-md z-50">
        {/* Invisible spacer to keep nav centered */}
        <div className="w-32 hidden md:block"></div>

        {/* Center: Quick Navigation Links */}
        <div className="flex gap-6 items-center bg-white/5 border border-white/10 px-6 py-2 rounded-full">
          {[
            { name: 'EXPERIENCE', id: 'experience' },
            { name: 'EDUCATION', id: 'education' },
            { name: 'PROJECTS', id: 'projects' },
            { name: 'ACHIEVEMENTS', id: 'achievements' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-[#38bdf8] transition-colors"
            >
              {item.name}
            </button>
          ))}
        </div>

        {/* Right: Resume Button
        <button className="bg-[#38bdf8] text-white px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest hover:scale-105 transition-all shadow-[0_0_15px_rgba(217,70,239,0.3)]">
          Resume.pdf
        </button> */}
      </nav>

      {/* 2. Professional Core - Wrapped with IDs for scrolling */}
      <div className="space-y-20">
        <section id="hero"><Hero /></section>
        <section id="experience"><Experience /></section>
        <section id="education"><Education /></section>
        <section id="projects"><Projects /></section>
        <TechStack />
        <section id="achievements"><Achievements /></section>
      </div>

      {/* 3. Interaction Section */}
      <section id="console" className="max-w-7xl mx-auto px-6 py-24 border-t border-white/10">
        <div className="mb-12">
          <h2 className="text-5xl font-black tracking-tighter uppercase italic">
            AI POWERED <span className="text-[#38bdf8]">Recruiter Console</span>
          </h2>
          <p className="text-gray-400 mt-4 text-xl">
            Interview my autonomous agent to verify my technical fit for your team.
          </p>
        </div>
        <Chatbot />
      </section>

      {/* 4. Footer */}
      <footer className="py-10 text-center text-gray-600 text-sm border-t border-white/5 uppercase tracking-widest">
        © 2026 JANHAVII P KULKARNI
      </footer>
    </main>
  );
}

