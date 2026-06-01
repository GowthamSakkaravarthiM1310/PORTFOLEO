import React from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

interface Certification {
  id: number;
  title: string;
  provider: string;
  date: string;
  idCode: string;
  color: string;
}

export const Certifications: React.FC = () => {
  const certifications: Certification[] = [
    {
      id: 1,
      title: 'Introduction to Internet of Things',
      provider: 'NPTEL (Swayam)',
      date: 'July – Oct 2024',
      idCode: 'NPTEL24CS112S84610143',
      color: 'from-purple-500 to-indigo-600'
    },
    {
      id: 2,
      title: 'Big Data Computing',
      provider: 'NPTEL (Swayam)',
      date: 'Feb – Apr 2025',
      idCode: 'NPTEL25CS420S93210375',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 3,
      title: 'React.js & Full-Stack Certifications',
      provider: 'LinkedIn Learning',
      date: 'Dec 2024',
      idCode: 'LIC-9442462039-ReactFS',
      color: 'from-emerald-400 to-teal-500'
    }
  ];

  return (
    <section id="certifications" className="py-24 px-6 md:px-12 max-w-6xl mx-auto relative">
      {/* Background spot glow */}
      <div className="absolute top-[30%] right-[10%] w-72 h-72 bg-glow-blue/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col items-center mb-16 text-center">
        <span className="text-glow-purple text-sm font-semibold tracking-widest uppercase mb-2">Qualifications</span>
        <h2 className="font-display text-3xl md:text-5xl font-extrabold text-white">Certifications</h2>
        <div className="w-12 h-1 bg-gradient-to-r from-glow-purple to-glow-blue mt-4 rounded-full" />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {certifications.map((cert, index) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            className="glass-panel-hover p-6 rounded-2xl flex flex-col justify-between relative overflow-hidden group"
          >
            {/* Top color tag */}
            <div className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${cert.color} opacity-80`} />

            <div>
              {/* Badge Icon */}
              <div className="flex justify-between items-start mb-6">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cert.color} p-[1px] flex items-center justify-center text-white shadow-lg`}>
                  <div className="w-full h-full rounded-xl bg-space-black flex items-center justify-center text-slate-300 group-hover:text-white transition-colors">
                    <Award size={18} />
                  </div>
                </div>
                
                {/* Secondary label */}
                <span className="text-[10px] font-mono text-slate-400 bg-white/5 border border-white/5 px-2 py-0.5 rounded">
                  VERIFIED
                </span>
              </div>

              {/* Title */}
              <h3 className="font-display text-lg font-bold text-white mb-2 leading-snug group-hover:text-glow-purple transition-colors">
                {cert.title}
              </h3>
              
              {/* Provider */}
              <p className="text-gradient-purple-blue text-xs font-semibold uppercase tracking-wider mb-4">
                {cert.provider}
              </p>
            </div>

            {/* Verification code details */}
            <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-[9px] text-slate-500 font-mono tracking-wider uppercase">Credentials Code</span>
                <span className="text-xs text-slate-400 font-mono font-medium truncate max-w-[150px]">
                  {cert.idCode}
                </span>
              </div>
              
              <span className="text-xs text-slate-400 font-mono flex items-center gap-1">
                {cert.date}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
