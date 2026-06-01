import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface SideNavProps {
  sections: { id: string; label: string }[];
}

export const SideNav: React.FC<SideNavProps> = ({ sections }) => {
  const [activeSection, setActiveSection] = useState(sections[0]?.id || '');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    // 1. Monitor active section via Intersection Observer
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -40% 0px', // Trigger when section is in the middle of viewport
      threshold: 0.1,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    // 2. Monitor scroll progress
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress(window.scrollY / totalScroll);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, [sections]);

  const handleDotClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed right-6 md:right-8 top-1/2 -translate-y-1/2 z-40 hidden sm:flex flex-col items-center">
      {/* Scroll Progress Line Track */}
      <div className="relative w-[2px] h-64 bg-white/10 rounded-full mb-4 flex items-start justify-center">
        {/* Fill Line */}
        <motion.div
          className="absolute top-0 w-full bg-gradient-to-b from-glow-blue via-glow-purple to-glow-teal rounded-full"
          style={{ height: `${scrollProgress * 100}%` }}
        />
        
        {/* Floating Indicator Dots */}
        <div className="absolute inset-0 flex flex-col justify-between py-1 items-center h-full pointer-events-none">
          {sections.map((sec) => {
            const isActive = activeSection === sec.id;
            return (
              <div 
                key={sec.id}
                className={`w-[6px] h-[6px] rounded-full transition-all duration-300 ${
                  isActive ? 'bg-glow-purple scale-125 glow-shadow-purple' : 'bg-white/20'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Vertical Navigation Dots with Labels */}
      <div className="flex flex-col gap-6 items-center">
        {sections.map((section) => {
          const isActive = activeSection === section.id;
          return (
            <button
              key={section.id}
              onClick={() => handleDotClick(section.id)}
              className="relative group flex items-center justify-center w-8 h-8 focus:outline-none cursor-pointer"
              aria-label={`Scroll to ${section.label}`}
            >
              {/* Spinning Outer Ring for Active */}
              {isActive && (
                <motion.div
                  layoutId="activeRing"
                  className="absolute w-6 h-6 border border-glow-purple rounded-full"
                  transition={{ type: 'spring', stiffness: 250, damping: 25 }}
                />
              )}

              {/* Central Core Dot */}
              <div
                className={`w-2 h-2 rounded-full transition-all duration-500 z-10 ${
                  isActive 
                    ? 'bg-gradient-to-r from-glow-purple to-glow-blue scale-150 shadow-[0_0_12px_#a855f7]' 
                    : 'bg-slate-500 group-hover:bg-slate-300 group-hover:scale-125'
                }`}
              />

              {/* Tooltip text showing on hover */}
              <span className="absolute right-10 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg border border-white/10 bg-space-black/90 text-xs font-display font-medium text-slate-300 opacity-0 scale-95 origin-right pointer-events-none group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.5)] whitespace-nowrap">
                {section.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
