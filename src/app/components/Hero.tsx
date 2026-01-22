
// // "use client";
// // import { motion } from "framer-motion";

// // export default function Hero() {
// //   return (
// //     <section className="hero-container">
// //       {/* Left Side: Professional Summary */}
// //       <motion.div 
// //         initial={{ opacity: 0, x: -30 }}
// //         animate={{ opacity: 1, x: 0 }}
// //         transition={{ duration: 0.8 }}
// //         className="space-y-6"
// //       >
// //         <div className="flex gap-3">
// //           <span className="tech-tag">MS AI • 4.0 GPA</span>
// //           <span className="tech-tag">BE IT • 9.86 CGPA</span>
// //         </div>
        
// //         <div className="space-y-2">
// //           <p className="text-xl font-mono text-accent tracking-widest uppercase">AI/ML Engineer</p>
// //           <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none">
// //             JANHAVII P <br />
// //             <span className="text-accent">KULKARNI</span>
// //           </h1>
// //         </div>

// //         <p className="text-gray-400 max-w-lg text-lg leading-relaxed">
// //           Specializing in <span className="text-white font-semibold">high-performance ML systems</span> and 
// //           multimodal deep-learning pipelines. Proven expertise in reducing inference latency by 40% 
// //           and deploying scalable, production-ready AI architectures.
// //         </p>

// //         <div className="flex flex-wrap gap-4 pt-4 items-center">
// //           <button className="btn-primary flex items-center gap-2">
// //             View Resume 
// //             <span className="text-xs">↓</span>
// //           </button>
          
// //           <div className="flex gap-4 ml-2">
// //              <a href="https://github.com/JANHAVIKULKARNI12" className="text-gray-500 hover:text-accent transition-colors font-mono text-sm">GitHub</a>
// //              <a href="https://www.linkedin.com/in/kullkarnij/" className="text-gray-500 hover:text-accent transition-colors font-mono text-sm">LinkedIn</a>
// //           </div>
// //         </div>
// //       </motion.div>

// //       {/* Right Side: Interactive Image with Glow */}
// //       <motion.div 
// //         initial={{ opacity: 0, scale: 0.9 }}
// //         animate={{ opacity: 1, scale: 1 }}
// //         transition={{ duration: 1 }}
// //         className="neon-profile-wrapper"
// //       >
// //         {/* Decorative Circle Background */}
// //         <div className="absolute inset-0 bg-accent/10 rounded-full blur-3xl animate-pulse"></div>
        
// //         <img 
// //           src="/janhavi.jpg" 
// //           alt="Janhavi Kulkarni"
// //           className="neon-profile-image"
// //           onError={(e) => {
// //             e.currentTarget.src = "https://ui-avatars.com/api/?name=Janhavii+Kulkarni&background=0b0b0f&color=d946ef&size=512";
// //           }}
// //         />
        
// //         {/* Floating Badge */}
// //         <motion.div 
// //           animate={{ y: [0, -10, 0] }}
// //           transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
// //           className="absolute bottom-10 -left-10 glass-card p-4 flex items-center gap-3 backdrop-blur-xl border-accent/20"
// //         >
// //           <div className="w-2 h-2 rounded-full bg-green-500 animate-ping"></div>
// //           <span className="text-[10px] font-black uppercase tracking-tighter">GPU Optimization Expert</span>
// //         </motion.div>
// //       </motion.div>
// //     </section>
// //   );
// // }

// "use client";
// import { motion } from "framer-motion";

// export default function Hero() {
//   return (
//     <section className="hero-container">
//       {/* Left Side: Professional Summary */}
//       <motion.div 
//         initial={{ opacity: 0, x: -30 }}
//         animate={{ opacity: 1, x: 0 }}
//         transition={{ duration: 0.8 }}
//         className="space-y-6"
//       >
//         <div className="flex gap-3">
//           <span className="tech-tag">MS AI • 4.0 GPA</span>
//           <span className="tech-tag">BE IT • 9.86 CGPA</span>
//         </div>
        
//         <div className="space-y-2">
//           <p className="text-xl font-mono text-accent tracking-widest uppercase">AI/ML Engineer</p>
//           <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none">
//             JANHAVII P <br />
//             <span className="text-accent">KULKARNI</span>
//           </h1>
//         </div>

//         <p className="text-gray-400 max-w-lg text-lg leading-relaxed">
//           Specializing in <span className="text-white font-semibold">high-performance ML systems</span> and 
//           multimodal deep-learning pipelines. Proven expertise in reducing inference latency by 40% 
//           and deploying scalable, production-ready AI architectures.
//         </p>

//         <div className="flex flex-wrap gap-4 pt-4 items-center">
//           {/* UPDATED: Download Resume Button */}
//           <a 
//             href="/resume.pdf" 
//             target="_blank"
//             download="Janhavi_Kulkarni_Resume.pdf"
//             className="btn-primary flex items-center gap-2 cursor-pointer"
//           >
//             Download Resume 
//             <span className="text-xs">↓</span>
//           </a>
          
//           <div className="flex gap-4 ml-2">
//              <a href="https://github.com/JANHAVIKULKARNI12" target="_blank" className="text-gray-500 hover:text-accent transition-colors font-mono text-sm">GitHub</a>
//              <a href="https://www.linkedin.com/in/kullkarnij/" target="_blank" className="text-gray-500 hover:text-accent transition-colors font-mono text-sm">LinkedIn</a>
//           </div>
//         </div>
//       </motion.div>

//       {/* Right Side: Interactive Image with Glow */}
//       <motion.div 
//         initial={{ opacity: 0, scale: 0.9 }}
//         animate={{ opacity: 1, scale: 1 }}
//         transition={{ duration: 1 }}
//         className="neon-profile-wrapper"
//       >
//         {/* Decorative Circle Background */}
//         <div className="absolute inset-0 bg-accent/10 rounded-full blur-3xl animate-pulse"></div>
        
//         {/* UPDATED: Profile Image Source */}
//         <img 
//           src="/profileimage.png" 
//           alt="Janhavi Kulkarni"
//           className="neon-profile-image object-cover" // Added object-cover to ensure it fits the circle
//           onError={(e) => {
//             e.currentTarget.src = "https://ui-avatars.com/api/?name=Janhavii+Kulkarni&background=0b0b0f&color=d946ef&size=512";
//           }}
//         />
        
//         {/* Floating Badge */}
//         <motion.div 
//           animate={{ y: [0, -10, 0] }}
//           transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
//           className="absolute bottom-10 -left-10 glass-card p-4 flex items-center gap-3 backdrop-blur-xl border-accent/20"
//         >
//           <div className="w-2 h-2 rounded-full bg-green-500 animate-ping"></div>
//           <span className="text-[10px] font-black uppercase tracking-tighter">GPU Optimization Expert</span>
//         </motion.div>
//       </motion.div>
//     </section>
//   );
// }

"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="hero-container">
      {/* Left Side: Professional Summary */}
      <motion.div 
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="space-y-6"
      >
        <div className="flex gap-3">
          <span className="tech-tag">MS AI • 4.0 GPA</span>
          <span className="tech-tag">BE IT • 9.86 CGPA</span>
        </div>
        
        <div className="space-y-2">
          <p className="text-xl font-mono text-accent tracking-widest uppercase">AI/ML Engineer</p>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none">
            JANHAVII P <br />
            <span className="text-accent">KULKARNI</span>
          </h1>
        </div>

        <p className="text-gray-400 max-w-lg text-lg leading-relaxed">
          Specializing in <span className="text-white font-semibold">high-performance ML systems</span> and 
          multimodal deep-learning pipelines. Proven expertise in reducing inference latency by 40% 
          and deploying scalable, production-ready AI architectures.
        </p>

        <div className="flex flex-wrap gap-4 pt-4 items-center">
          <a 
            href="/resume.pdf" 
            target="_blank"
            download="Janhavi_Kulkarni_Resume.pdf"
            className="btn-primary flex items-center gap-2 cursor-pointer"
          >
            Download Resume 
            <span className="text-xs">↓</span>
          </a>
          
          <div className="flex gap-4 ml-2">
             <a href="https://github.com/JANHAVIKULKARNI12" target="_blank" className="text-gray-500 hover:text-accent transition-colors font-mono text-sm">GitHub</a>
             <a href="https://www.linkedin.com/in/kullkarnij/" target="_blank" className="text-gray-500 hover:text-accent transition-colors font-mono text-sm">LinkedIn</a>
          </div>
        </div>
      </motion.div>

      {/* Right Side: Interactive Image with Glow */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="neon-profile-wrapper"
      >
        {/* Decorative Circle Background */}
        <div className="absolute inset-0 bg-accent/10 rounded-full blur-3xl animate-pulse"></div>
        
        {/* Profile Image */}
        <img 
          src="/profileimage.png" 
          alt="Janhavi Kulkarni"
          className="neon-profile-image object-cover"
          onError={(e) => {
            e.currentTarget.src = "https://ui-avatars.com/api/?name=Janhavii+Kulkarni&background=0b0b0f&color=d946ef&size=512";
          }}
        />
        
        {/* DELETED: GPU Floating Badge removed from here */}
      </motion.div>
    </section>
  );
}