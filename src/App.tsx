import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Components Import
import { Loader } from './components/Loader';
import { Background } from './components/Background';
import { SideNav } from './components/SideNav';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Stats } from './components/Stats';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';

function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  // Sections config for side nav
  const sections = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'stats', label: 'Stats' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {!isLoaded && <Loader key="loader" onComplete={() => setIsLoaded(true)} />}
      </AnimatePresence>

      {isLoaded && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="relative min-h-screen text-slate-200"
        >
          {/* Background Canvas Particles */}
          <Background />

          {/* Floating Side Nav Bar Progress */}
          <SideNav sections={sections} />

          {/* Main Portfolio Single Scroll Page */}
          <main className="w-full relative z-10 overflow-x-hidden">
            {/* 1. Hero Section */}
            <Hero 
              onContactClick={() => handleScrollTo('contact')}
              onProjectsClick={() => handleScrollTo('projects')}
            />

            {/* Section Dividers / Transitions */}
            <div className="w-full max-w-5xl mx-auto h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />

            {/* 2. About Me Section */}
            <About />

            <div className="w-full max-w-5xl mx-auto h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />

            {/* 3. Experience Section */}
            <Experience />

            <div className="w-full max-w-5xl mx-auto h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />

            {/* 4. Skills Section */}
            <Skills />

            <div className="w-full max-w-5xl mx-auto h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />

            {/* 5. Projects Section */}
            <Projects />

            <div className="w-full max-w-5xl mx-auto h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />

            {/* 6. Achievements / Stats Section */}
            <Stats />

            <div className="w-full max-w-5xl mx-auto h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />

            {/* 7. Certifications Section */}
            <Certifications />

            <div className="w-full max-w-5xl mx-auto h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />

            {/* 8. Contact Section */}
            <Contact />
          </main>

          {/* Footer */}
          <footer className="w-full py-12 px-6 border-t border-white/5 bg-black/40 backdrop-blur-md relative z-10 flex flex-col items-center gap-4 text-center">
            <p className="text-sm text-slate-400 font-medium">
              Designed and Developed by <span className="text-white font-bold hover:text-glow-purple transition-colors">Gowtham Sakkaravarthi M</span>
            </p>
            <p className="text-xs text-slate-500 font-mono">
              © {new Date().getFullYear()} • Powered by React + Vite + Tailwind CSS + Framer Motion
            </p>
          </footer>
        </motion.div>
      )}
    </>
  );
}

export default App;
