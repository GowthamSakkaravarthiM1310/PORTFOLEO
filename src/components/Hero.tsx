import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowRight, Download } from 'lucide-react';
import confetti from 'canvas-confetti';
import profilePhoto from '../assets/profile-photo.jpg';

interface HeroProps {
  onContactClick: () => void;
  onProjectsClick: () => void;
}

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export const Hero: React.FC<HeroProps> = ({ onContactClick, onProjectsClick }) => {
  const triggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.8 },
      colors: ['#a855f7', '#3b82f6', '#14b8a6']
    });
  };

  const handleDownloadResume = () => {
    triggerConfetti();
    alert("Downloading Gowtham's Resume... (Success)");
  };

  // Floating particles background generation
  const particles = useMemo(() => {
    return Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      size: Math.random() * 3 + 1.5, // 1.5px to 4.5px
      x: Math.random() * 100, // percentage
      y: Math.random() * 100, // percentage
      duration: Math.random() * 12 + 10, // 10s to 22s
      delay: Math.random() * -10,
    }));
  }, []);

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [showCursorGlow, setShowCursorGlow] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const x = (clientX - window.innerWidth / 2) / 35; // parallax multiplier
      const y = (clientY - window.innerHeight / 2) / 35;
      setMousePosition({ x, y });
    };

    const updateCursor = (e: MouseEvent) => {
      const rect = document.getElementById('hero')?.getBoundingClientRect();
      if (rect) {
        setCursorPos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    
    const section = document.getElementById('hero');
    if (section) {
      section.addEventListener('mousemove', updateCursor);
      const enter = () => setShowCursorGlow(true);
      const leave = () => setShowCursorGlow(false);
      section.addEventListener('mouseenter', enter);
      section.addEventListener('mouseleave', leave);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        if (section) {
          section.removeEventListener('mousemove', updateCursor);
          section.removeEventListener('mouseenter', enter);
          section.removeEventListener('mouseleave', leave);
        }
      };
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Framer motion variants
  const imageVariants = {
    hidden: { x: -60, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1] as any
      }
    }
  };

  const nameContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.035,
        delayChildren: 0.3,
      }
    }
  };

  const letterVariants = {
    hidden: { y: 25, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1] as any
      }
    }
  };

  const badgeVariants = {
    hidden: { opacity: 0, scale: 0.85, y: -15 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut" as any
      }
    }
  };

  const roleVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.9,
        duration: 0.8,
        ease: "easeOut" as any
      }
    }
  };

  const descVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay: 1.1,
        duration: 0.8,
        ease: "easeOut" as any
      }
    }
  };

  const buttonContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 1.3,
      }
    }
  };

  const buttonVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1] as any
      }
    }
  };

  const socialContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 1.7,
      }
    }
  };

  const socialItemVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 10 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut" as any
      }
    }
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-6 overflow-hidden"
    >
      {/* Subtle floating particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute bg-white/20 rounded-full pointer-events-none -z-10"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [0, -50, 0],
            opacity: [0.15, 0.45, 0.15],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}

      {/* Subtle cursor-follow glow */}
      {showCursorGlow && (
        <div
          className="absolute pointer-events-none -z-10 w-[500px] h-[500px] rounded-full bg-glow-purple/6 blur-[110px] transition-opacity duration-300"
          style={{
            left: cursorPos.x - 250,
            top: cursorPos.y - 250,
          }}
        />
      )}

      {/* Hero Content Container */}
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10 text-center lg:text-left">
        
        {/* Left Column: Profile Image with glowing background and animations */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <motion.div
            variants={imageVariants}
            initial="hidden"
            animate="visible"
            style={{
              x: mousePosition.x * 0.4,
              y: mousePosition.y * 0.4,
            }}
            className="relative flex items-center justify-center"
          >
            {/* Animated Glow Blobs behind the image */}
            <div className="absolute inset-0 -z-10 flex items-center justify-center">
              <motion.div
                animate={{
                  scale: [1, 1.25, 1],
                  opacity: [0.25, 0.45, 0.25],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] bg-gradient-to-tr from-glow-purple/30 to-glow-blue/20 rounded-full blur-[60px]"
              />
              <motion.div
                animate={{
                  scale: [1.2, 1, 1.2],
                  opacity: [0.2, 0.35, 0.2],
                  rotate: [360, 180, 0],
                }}
                transition={{
                  duration: 12,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute w-[240px] h-[240px] sm:w-[280px] sm:h-[280px] bg-gradient-to-bl from-glow-blue/20 to-glow-teal/20 rounded-full blur-[80px]"
              />
            </div>

            {/* Floating container with hover scale */}
            <motion.div
              animate={{
                y: [-8, 8, -8],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              whileHover={{ scale: 1.03 }}
              className="relative group cursor-pointer"
            >
              {/* Glowing/Spinning Border Ring */}
              <div className="absolute -inset-1.5 rounded-full bg-gradient-to-r from-glow-purple via-indigo-500 to-glow-blue opacity-70 blur-sm group-hover:opacity-100 group-hover:blur-md transition duration-1000 group-hover:duration-200 animate-spin-slow" />
              
              {/* Glassmorphic image frame */}
              <div className="relative p-1 rounded-full bg-space-black/85 backdrop-blur-xl border border-white/10 overflow-hidden w-64 h-64 sm:w-80 sm:h-80 lg:w-[360px] lg:h-[360px] shadow-[0_0_35px_rgba(168,85,247,0.3)] group-hover:shadow-[0_0_50px_rgba(168,85,247,0.45)] transition-shadow duration-500">
                <img
                  src={profilePhoto}
                  alt="Gowtham Sakkaravarthi"
                  className="w-full h-full rounded-full object-cover transition-transform duration-500 group-hover:scale-102"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Right Column: Text Details, Buttons & Social Links */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start">
          {/* Glow Badge */}
          <motion.div 
            variants={badgeVariants}
            initial="hidden"
            animate="visible"
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-glow-purple/30 bg-glow-purple/10 text-xs font-semibold text-glow-purple mb-6 glow-shadow-purple"
          >
            <span className="w-2 h-2 rounded-full bg-glow-purple animate-pulse" />
            AVAILABLE FOR INTERNSHIPS & FULL-TIME ROLES
          </motion.div>

          {/* Name Title with letter-by-letter reveal and shimmer */}
          <motion.h1 
            variants={nameContainerVariants}
            initial="hidden"
            animate="visible"
            className="font-display text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-4 flex flex-wrap justify-center lg:justify-start"
          >
            <span className="inline-block mr-3 text-white">
              {"Gowtham".split("").map((char, index) => (
                <motion.span
                  key={index}
                  variants={letterVariants}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              ))}
            </span>
            <span className="inline-block text-gradient">
              {"Sakkaravarthi M".split("").map((char, index) => (
                <motion.span
                  key={index}
                  variants={letterVariants}
                  className="inline-block"
                  style={{ display: char === " " ? "inline" : "inline-block" }}
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </span>
          </motion.h1>

          {/* Role Title */}
          <motion.div 
            variants={roleVariants}
            initial="hidden"
            animate="visible"
            className="font-display text-2xl sm:text-3xl font-bold mb-6 text-slate-300 flex items-center justify-center lg:justify-start gap-2"
          >
            <span>Java</span>
            <span className="text-gradient-purple-blue">Full Stack Developer</span>
          </motion.div>

          {/* Tagline */}
          <motion.p 
            variants={descVariants}
            initial="hidden"
            animate="visible"
            className="text-base sm:text-lg text-slate-400 max-w-2xl mb-10 leading-relaxed font-sans"
          >
            Building scalable web applications and solving real-world problems through clean, robust, and efficient code.
          </motion.p>

          {/* Primary Call to Actions */}
          <motion.div 
            variants={buttonContainerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center w-full mb-12"
          >
            <motion.button
              variants={buttonVariants}
              onClick={handleDownloadResume}
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-display font-semibold text-white bg-gradient-to-r from-glow-purple to-indigo-600 hover:from-glow-purple/90 hover:to-indigo-600/90 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_30px_rgba(168,85,247,0.55)] transition-all duration-300 scale-100 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Download size={18} />
              Download Resume
            </motion.button>
            
            <motion.button
              variants={buttonVariants}
              onClick={onProjectsClick}
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-display font-semibold text-slate-200 glass-panel hover:bg-white/10 hover:text-white flex items-center justify-center gap-2 scale-100 hover:scale-105 active:scale-95 cursor-pointer"
            >
              View Projects
              <ArrowRight size={18} className="text-glow-blue" />
            </motion.button>

            <motion.button
              variants={buttonVariants}
              onClick={onContactClick}
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-display font-semibold text-slate-200 glass-panel hover:bg-white/10 hover:text-white flex items-center justify-center gap-2 scale-100 hover:scale-105 active:scale-95 cursor-pointer"
            >
              Contact Me
            </motion.button>
          </motion.div>

          {/* Social Links */}
          <motion.div 
            variants={socialContainerVariants}
            initial="hidden"
            animate="visible"
            className="flex gap-4 justify-center lg:justify-start items-center w-full"
          >
            <motion.a
              variants={socialItemVariants}
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-xl flex items-center justify-center glass-panel-hover text-slate-400 hover:text-white"
              title="GitHub"
            >
              <GithubIcon />
            </motion.a>

            <motion.a
              variants={socialItemVariants}
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-xl flex items-center justify-center glass-panel-hover text-slate-400 hover:text-white"
              title="LinkedIn"
            >
              <LinkedinIcon />
            </motion.a>

            <motion.a
              variants={socialItemVariants}
              href="https://leetcode.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-xl flex items-center justify-center glass-panel-hover text-slate-400 hover:text-white"
              title="LeetCode"
            >
              <svg 
                viewBox="0 0 24 24" 
                width="20" 
                height="20" 
                fill="currentColor"
                className="w-5 h-5"
              >
                <path d="M16.102 17.93l-2.697 2.607c-.466.45-1.211.45-1.677 0l-8-7.728a1.134 1.134 0 010-1.62l8.023-7.75c.466-.45 1.211-.45 1.677 0l2.697 2.607c.466.45.466 1.18 0 1.63L11.758 12l4.344 4.3.466.45.466 1.18 0 1.63z" />
              </svg>
            </motion.a>

            <motion.a
              variants={socialItemVariants}
              href="mailto:cmariappan15@gmail.com"
              className="w-12 h-12 rounded-xl flex items-center justify-center glass-panel-hover text-slate-400 hover:text-white"
              title="Email"
            >
              <Mail size={20} />
            </motion.a>
          </motion.div>
        </div>

      </div>
      
      {/* Down arrow scroll helper */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-50 hover:opacity-100 transition-opacity">
        <span className="text-[10px] tracking-widest font-semibold uppercase text-slate-400">SCROLL DOWN</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-1.5 h-6 rounded-full bg-gradient-to-b from-glow-purple to-glow-blue"
        />
      </div>
    </section>
  );
};
