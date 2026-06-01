import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Calendar } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 px-6 md:px-12 max-w-6xl mx-auto relative">
      {/* Small header */}
      <div className="flex flex-col items-center mb-16 text-center">
        <span className="text-glow-purple text-sm font-semibold tracking-widest uppercase mb-2">Discovery</span>
        <h2 className="font-display text-3xl md:text-5xl font-extrabold text-white">About Me</h2>
        <div className="w-12 h-1 bg-gradient-to-r from-glow-purple to-glow-blue mt-4 rounded-full" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Biography (7 columns on large screen) */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-7 flex flex-col justify-between"
        >
          <div className="glass-panel p-8 md:p-10 rounded-3xl h-full flex flex-col justify-center relative overflow-hidden group">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-glow-purple/10 rounded-full blur-2xl group-hover:bg-glow-purple/15 transition-all duration-500" />
            
            <h3 className="font-display text-xl md:text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <span className="text-gradient-purple-blue">Professional Bio</span>
            </h3>
            
            <p className="text-slate-300 font-sans leading-relaxed text-base md:text-lg mb-6">
              Aspiring Full Stack Developer with strong knowledge of Java, Spring Boot, MySQL, MongoDB, and React.js. Passionate about developing scalable web applications, learning new technologies, and solving real-world challenges.
            </p>
            
            <p className="text-slate-400 font-sans leading-relaxed text-sm md:text-base">
              Currently pursuing my undergraduate studies, I dedicate my time to building full-stack applications, practicing algorithmic problem solving, and refining my development workflows. I believe in clean code architectures and intuitive user experiences.
            </p>
          </div>
        </motion.div>

        {/* Education (5 columns on large screen) */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-5"
        >
          <div className="glass-panel p-8 rounded-3xl h-full flex flex-col justify-between relative overflow-hidden group border-glow-blue/20">
            {/* Glowing Accent */}
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-glow-blue/10 rounded-full blur-3xl group-hover:bg-glow-blue/15 transition-all duration-500" />
            
            <div>
              <h3 className="font-display text-xl font-bold text-white mb-6 flex items-center gap-2">
                <GraduationCap className="text-glow-blue" />
                <span>Education Pathway</span>
              </h3>

              <div className="space-y-6">
                <div>
                  <h4 className="text-white font-bold text-lg font-display">B.Tech Information Technology</h4>
                  <p className="text-slate-400 text-sm mt-1">P.S.R Engineering College, Sivakasi</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 py-2 border-t border-white/5">
                  <div className="flex items-center gap-2 text-slate-300">
                    <Calendar className="w-4 h-4 text-glow-purple" />
                    <span className="text-sm font-semibold">2023 – 2027</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <Award className="w-4 h-4 text-glow-teal" />
                    <span className="text-sm font-semibold">Batch: Undergrad</span>
                  </div>
                </div>
              </div>
            </div>

            {/* CGPA display */}
            <div className="mt-8 p-6 rounded-2xl bg-white/3 border border-white/5 flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold tracking-wider text-slate-400 uppercase">Current Performance</span>
                <p className="text-white text-sm font-semibold mt-0.5">Cumulative GPA</p>
              </div>
              <div className="relative flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-glow-blue to-glow-purple flex items-center justify-center p-[2px] glow-shadow-blue">
                  <div className="w-full h-full rounded-full bg-space-black flex flex-col items-center justify-center">
                    <span className="text-white font-display text-lg font-bold">7.4</span>
                    <span className="text-[8px] text-slate-500 font-bold -mt-0.5">/ 10</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
