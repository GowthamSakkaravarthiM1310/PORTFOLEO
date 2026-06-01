import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';

interface ExperienceItem {
  id: number;
  company: string;
  role: string;
  period: string;
  location: string;
  description: string;
  skills: string[];
  initial: string;
  color: string;
}

export const Experience: React.FC = () => {
  const experiences: ExperienceItem[] = [
    {
      id: 1,
      company: 'Zoho Corporation Private Limited',
      role: 'Software Development Intern',
      period: 'Nov 2025 – Dec 2025',
      location: 'Chennai, Tamil Nadu',
      description: 'Completed comprehensive technical training focused on JavaScript core engines, OOP design principles, algorithmic aptitude, and core IT infrastructure systems.',
      skills: ['JavaScript', 'OOP Concepts', 'Data Structures', 'Problem Solving'],
      initial: 'Z',
      color: 'from-orange-500 to-red-500'
    },
    {
      id: 2,
      company: 'Ramaussys Technologies Pvt Ltd',
      role: 'Web Designing Intern',
      period: 'Dec 2024',
      location: 'Sivakasi, Tamil Nadu',
      description: 'Collaborated on developing software platforms for the education sector. Focused heavily on UI development, implementing modern styling practices, and responsive design systems.',
      skills: ['UI Development', 'Web Design', 'HTML5/CSS3', 'Framer / Figma'],
      initial: 'R',
      color: 'from-blue-500 to-indigo-600'
    }
  ];

  return (
    <section id="experience" className="py-24 px-6 md:px-12 max-w-5xl mx-auto relative">
      {/* Background glow */}
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-72 h-72 bg-glow-blue/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col items-center mb-20 text-center">
        <span className="text-glow-blue text-sm font-semibold tracking-widest uppercase mb-2">History</span>
        <h2 className="font-display text-3xl md:text-5xl font-extrabold text-white">Work Experience</h2>
        <div className="w-12 h-1 bg-gradient-to-r from-glow-blue to-glow-purple mt-4 rounded-full" />
      </div>

      {/* Timeline track */}
      <div className="relative border-l border-white/10 md:ml-32 py-2">
        {/* Neon vertical connection line overlay */}
        <div className="absolute top-0 bottom-0 left-0 w-[2px] bg-gradient-to-b from-glow-blue via-glow-purple to-transparent" />

        {experiences.map((exp, index) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: index * 0.15 }}
            className="relative pl-8 md:pl-12 pb-12 last:pb-2 group"
          >
            {/* Timeline Dot with pulsing effect */}
            <div className="absolute -left-[13px] top-1.5 z-10">
              <div className="w-6 h-6 rounded-full bg-space-black border-2 border-glow-purple flex items-center justify-center relative timeline-dot">
                <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-glow-purple to-glow-blue" />
              </div>
            </div>

            {/* Time badge floated to left on desktop */}
            <div className="absolute left-[-160px] top-1.5 hidden md:flex items-center gap-1.5 text-slate-400 font-mono text-sm w-36 justify-end pr-8">
              <Calendar size={14} className="text-glow-purple" />
              <span>{exp.period}</span>
            </div>

            {/* Main Experience Card */}
            <div className="glass-panel-hover p-6 md:p-8 rounded-2xl relative overflow-hidden">
              {/* Top gradient edge */}
              <div className={`absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r ${exp.color} opacity-70`} />

              {/* Title & Organization Info */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                <div className="flex items-center gap-4">
                  {/* Monogram Badge */}
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${exp.color} p-[1px] flex-shrink-0 glow-shadow-blue`}>
                    <div className="w-full h-full rounded-xl bg-space-black flex items-center justify-center text-white font-display font-extrabold text-lg">
                      {exp.initial}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-display text-lg font-bold text-white tracking-wide">{exp.role}</h3>
                    <p className="text-gradient-purple-blue font-semibold text-sm">{exp.company}</p>
                  </div>
                </div>

                {/* Mobile Period & Location Indicators */}
                <div className="flex flex-wrap gap-3 text-xs text-slate-400 md:hidden mt-1">
                  <span className="flex items-center gap-1">
                    <Calendar size={12} className="text-glow-purple" />
                    {exp.period}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin size={12} className="text-glow-blue" />
                    {exp.location}
                  </span>
                </div>

                <div className="hidden md:flex items-center gap-1.5 text-xs text-slate-400">
                  <MapPin size={12} className="text-glow-blue" />
                  <span>{exp.location}</span>
                </div>
              </div>

              {/* Body Text */}
              <p className="text-slate-300 font-sans text-sm md:text-base leading-relaxed mb-6">
                {exp.description}
              </p>

              {/* Skills Tags */}
              <div className="flex flex-wrap gap-2">
                {exp.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs px-3 py-1 rounded-md border border-white/5 bg-white/3 text-slate-300 hover:border-glow-purple/40 hover:text-white transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
