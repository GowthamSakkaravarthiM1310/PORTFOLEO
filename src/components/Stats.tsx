import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FolderGit2, Code, FileBadge, Network } from 'lucide-react';

interface StatItem {
  id: number;
  label: string;
  targetValue: number;
  suffix: string;
  icon: React.ComponentType<any>;
  color: string;
}

const Counter: React.FC<{ target: number; duration?: number; suffix: string }> = ({ target, duration = 1500, suffix }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = target;
    if (start === end) return;

    const totalMiliseconds = duration;
    const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 20);
    
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) {
        clearInterval(timer);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isInView, target, duration]);

  return (
    <span ref={ref} className="font-display font-black text-4xl sm:text-5xl tracking-tight text-white">
      {count}{suffix}
    </span>
  );
};

export const Stats: React.FC = () => {
  const stats: StatItem[] = [
    {
      id: 1,
      label: 'Total Projects',
      targetValue: 15,
      suffix: '+',
      icon: FolderGit2,
      color: 'from-purple-500 to-indigo-600'
    },
    {
      id: 2,
      label: 'Tech Stack Assets',
      targetValue: 12,
      suffix: '+',
      icon: Code,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 3,
      label: 'Certifications',
      targetValue: 5,
      suffix: '+',
      icon: FileBadge,
      color: 'from-emerald-400 to-teal-500'
    },
    {
      id: 4,
      label: 'Internships Completed',
      targetValue: 2,
      suffix: '',
      icon: Network,
      color: 'from-orange-500 to-amber-500'
    }
  ];

  return (
    <section id="stats" className="py-20 px-6 md:px-12 max-w-6xl mx-auto relative">
      {/* Background Neon Spot */}
      <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-glow-purple/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Stats Cards Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const StatIcon = stat.icon;
          return (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-panel-hover p-6 sm:p-8 rounded-2xl flex flex-col justify-between items-center text-center relative overflow-hidden group"
            >
              {/* Subtle top indicator */}
              <div className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${stat.color} opacity-80`} />

              {/* Glowing Background Ring */}
              <div className="absolute w-24 h-24 bg-white/3 rounded-full blur-xl group-hover:bg-glow-purple/5 transition-colors duration-500 -top-8 -right-8 pointer-events-none" />

              {/* Icon Container */}
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} p-[1px] mb-4 flex items-center justify-center text-white shadow-lg`}>
                <div className="w-full h-full rounded-xl bg-space-black flex items-center justify-center text-slate-300 group-hover:text-white transition-colors">
                  <StatIcon size={18} />
                </div>
              </div>

              {/* Numerical Counter */}
              <Counter target={stat.targetValue} suffix={stat.suffix} />

              {/* Label */}
              <span className="text-slate-400 font-sans text-xs sm:text-sm font-medium mt-2 tracking-wide">
                {stat.label}
              </span>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
