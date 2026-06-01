import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Heart, Coffee, ShieldAlert, Users, ShoppingCart } from 'lucide-react';

const GithubIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="16"
    height="16"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  demoUrl: string;
  icon: React.ComponentType<any>;
  themeColor: string;
  bgGradient: string;
}

export const Projects: React.FC = () => {
  const projects: Project[] = [
    {
      id: 1,
      title: 'Blood Bank Management System',
      category: 'Full Stack Health-Tech',
      description: 'A comprehensive web application designed for hospitals and blood banks. Streamlines blood donation tracking, schedules, active donor directories, real-time inventory management, and automated emergency blood request dispatches.',
      techStack: ['React-Vite', 'Java', 'Spring Boot', 'MySQL'],
      githubUrl: 'https://github.com',
      demoUrl: 'https://demo.com',
      icon: Heart,
      themeColor: 'from-rose-500 to-red-600',
      bgGradient: 'from-red-500/10 via-purple-500/5 to-transparent'
    },
    {
      id: 2,
      title: 'Canteen Management System',
      category: 'Enterprise Food-Tech',
      description: 'Full-stack automation platform developed for institutional cafeterias. Enables online menu scheduling, active order queues, real-time tracking, payment verification integration, and structural analytical dashboards for managers.',
      techStack: ['React-Vite', 'Java', 'Spring Boot', 'MongoDB'],
      githubUrl: 'https://github.com',
      demoUrl: 'https://demo.com',
      icon: Coffee,
      themeColor: 'from-orange-500 to-amber-600',
      bgGradient: 'from-orange-500/10 via-yellow-500/5 to-transparent'
    },
    {
      id: 3,
      title: 'Employee Productivity Tracker',
      category: 'Workplace SaaS',
      description: 'A structural tool measuring professional schedules and metrics. Monitors task assignments, timeline progress, daily logs, and compiles dynamic visual metrics dashboards to assist HR evaluations and department workflows.',
      techStack: ['React.js', 'Java', 'Spring Boot', 'MySQL'],
      githubUrl: 'https://github.com',
      demoUrl: 'https://demo.com',
      icon: ShieldAlert,
      themeColor: 'from-purple-500 to-indigo-600',
      bgGradient: 'from-purple-500/10 via-blue-500/5 to-transparent'
    },
    {
      id: 4,
      title: 'Team Collaboration Platform',
      category: 'Agile Tools',
      description: 'A collaborative project workspace supporting interactive boards, real-time task comments, timeline scheduling, team message boards, and comprehensive file storage configurations.',
      techStack: ['React.js', 'Java', 'Spring Boot', 'MySQL'],
      githubUrl: 'https://github.com',
      demoUrl: 'https://demo.com',
      icon: Users,
      themeColor: 'from-blue-500 to-cyan-600',
      bgGradient: 'from-blue-500/10 via-teal-500/5 to-transparent'
    },
    {
      id: 5,
      title: 'Negocart',
      category: 'E-Commerce Innovation',
      description: 'Specialized e-commerce application integrating a negotiation bidding engine. Allows customers to make offers on catalog prices which are automatically processed based on pre-defined algorithmic dealer ranges.',
      techStack: ['React-Vite', 'Spring Boot', 'MongoDB'],
      githubUrl: 'https://github.com',
      demoUrl: 'https://demo.com',
      icon: ShoppingCart,
      themeColor: 'from-teal-400 to-emerald-500',
      bgGradient: 'from-teal-500/10 via-emerald-500/5 to-transparent'
    }
  ];

  return (
    <section id="projects" className="py-24 px-6 md:px-12 max-w-6xl mx-auto relative">
      {/* Background decoration */}
      <div className="absolute bottom-[20%] left-0 w-96 h-96 bg-glow-blue/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col items-center mb-20 text-center">
        <span className="text-glow-blue text-sm font-semibold tracking-widest uppercase mb-2">Showcase</span>
        <h2 className="font-display text-3xl md:text-5xl font-extrabold text-white">Featured Projects</h2>
        <div className="w-12 h-1 bg-gradient-to-r from-glow-blue to-glow-purple mt-4 rounded-full" />
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((proj, idx) => {
          const ProjIcon = proj.icon;
          return (
            <motion.div
              key={proj.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.15 }}
              className={`glass-panel-hover rounded-3xl overflow-hidden flex flex-col justify-between group relative`}
            >
              {/* Graphic background blend */}
              <div className={`absolute inset-0 bg-gradient-to-br ${proj.bgGradient} opacity-50 transition-opacity duration-500 group-hover:opacity-80`} />

              <div className="p-8 relative z-10">
                {/* Project Header */}
                <div className="flex justify-between items-start mb-6">
                  {/* Category */}
                  <span className="text-xs font-mono font-semibold tracking-widest text-slate-400 uppercase">
                    {proj.category}
                  </span>

                  {/* Graphic Icon */}
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${proj.themeColor} flex items-center justify-center text-white shadow-lg`}>
                    <ProjIcon size={18} />
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-display text-2xl font-extrabold text-white mb-4 group-hover:text-glow-blue transition-colors">
                  {proj.title}
                </h3>

                {/* Description */}
                <p className="text-slate-300 font-sans text-sm md:text-base leading-relaxed mb-8">
                  {proj.description}
                </p>
              </div>

              {/* Bottom Actions and Tags */}
              <div className="px-8 pb-8 pt-2 border-t border-white/5 bg-black/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {proj.techStack.map((tech) => (
                    <span 
                      key={tech}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Link Shortcuts */}
                <div className="flex items-center gap-3">
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-white/3 border border-white/5 text-slate-400 hover:text-white hover:border-glow-purple/40 hover:bg-glow-purple/10 transition-all duration-300"
                    title="View Source Code"
                  >
                    <GithubIcon />
                  </a>
                  <a
                    href={proj.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-white/3 border border-white/5 text-slate-400 hover:text-white hover:border-glow-blue/40 hover:bg-glow-blue/10 transition-all duration-300"
                    title="Live Demo"
                  >
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
