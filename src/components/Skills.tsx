import React from 'react';
import { motion } from 'framer-motion';
import { 
  Code2, 
  Monitor, 
  Server, 
  Database, 
  Settings2 
} from 'lucide-react';

interface Skill {
  name: string;
  level: string;
}

interface SkillCategory {
  title: string;
  icon: React.ComponentType<any>;
  color: string;
  borderColor: string;
  skills: Skill[];
}

export const Skills: React.FC = () => {
  const skillCategories: SkillCategory[] = [
    {
      title: 'Languages',
      icon: Code2,
      color: 'from-purple-500 to-indigo-600',
      borderColor: 'border-purple-500/20 hover:border-purple-500/40',
      skills: [
        { name: 'Java', level: 'Advanced' },
        { name: 'JavaScript', level: 'Intermediate' },
        { name: 'Python', level: 'Intermediate' },
        { name: 'C', level: 'Basic' },
      ],
    },
    {
      title: 'Frontend',
      icon: Monitor,
      color: 'from-cyan-400 to-blue-500',
      borderColor: 'border-cyan-400/20 hover:border-cyan-400/40',
      skills: [
        { name: 'HTML5', level: 'Advanced' },
        { name: 'CSS3', level: 'Advanced' },
        { name: 'React', level: 'Intermediate' },
        { name: 'React-Vite', level: 'Intermediate' },
      ],
    },
    {
      title: 'Backend',
      icon: Server,
      color: 'from-blue-500 to-glow-purple',
      borderColor: 'border-blue-500/20 hover:border-blue-500/40',
      skills: [
        { name: 'Spring Boot', level: 'Advanced' },
        { name: 'REST APIs', level: 'Advanced' },
      ],
    },
    {
      title: 'Database',
      icon: Database,
      color: 'from-emerald-400 to-teal-500',
      borderColor: 'border-emerald-400/20 hover:border-emerald-400/40',
      skills: [
        { name: 'MySQL', level: 'Advanced' },
        { name: 'MongoDB', level: 'Intermediate' },
      ],
    },
    {
      title: 'Tools',
      icon: Settings2,
      color: 'from-amber-400 to-orange-500',
      borderColor: 'border-amber-400/20 hover:border-amber-400/40',
      skills: [
        { name: 'Postman', level: 'Advanced' },
        { name: 'Docker', level: 'Basic' },
        { name: 'Git & GitHub', level: 'Advanced' },
        { name: 'VS Code', level: 'Advanced' },
        { name: 'IntelliJ IDEA', level: 'Advanced' },
        { name: 'Eclipse', level: 'Intermediate' },
        { name: 'Linux', level: 'Intermediate' },
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  } as const;

  return (
    <section id="skills" className="py-24 px-6 md:px-12 max-w-6xl mx-auto relative">
      {/* Background radial glow */}
      <div className="absolute top-[40%] right-0 w-80 h-80 bg-glow-purple/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col items-center mb-16 text-center">
        <span className="text-glow-purple text-sm font-semibold tracking-widest uppercase mb-2">Capabilities</span>
        <h2 className="font-display text-3xl md:text-5xl font-extrabold text-white">Skills Matrix</h2>
        <div className="w-12 h-1 bg-gradient-to-r from-glow-purple to-glow-blue mt-4 rounded-full" />
      </div>

      {/* Skills Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
      >
        {skillCategories.map((cat) => {
          const Icon = cat.icon;
          return (
            <motion.div
              key={cat.title}
              variants={itemVariants}
              className={`glass-panel p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-between ${cat.borderColor} group`}
            >
              <div>
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className={`p-2.5 rounded-lg bg-gradient-to-r ${cat.color} text-white shadow-md flex items-center justify-center`}>
                    <Icon size={20} />
                  </div>
                  <h3 className="font-display text-lg font-bold text-white group-hover:text-glow-purple transition-colors">
                    {cat.title}
                  </h3>
                </div>

                {/* Skill List */}
                <div className="space-y-4">
                  {cat.skills.map((skill) => (
                    <div key={skill.name} className="flex flex-col gap-1.5 group/skill">
                      <div className="flex justify-between items-center text-xs font-mono">
                        <span className="text-slate-200 group-hover/skill:text-white transition-colors">
                          {skill.name}
                        </span>
                        <span className="text-slate-400 font-semibold">{skill.level}</span>
                      </div>
                      
                      {/* Bar Level representation */}
                      <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <div 
                          className={`h-full bg-gradient-to-r ${cat.color} rounded-full transition-all duration-1000 ease-out`}
                          style={{ 
                            width: skill.level === 'Advanced' 
                              ? '90%' 
                              : skill.level === 'Intermediate' 
                              ? '70%' 
                              : '45%' 
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
};
