import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoaderProps {
  onComplete: () => void;
}

export const Loader: React.FC<LoaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState('Initializing system...');

  const textSequence = [
    { threshold: 15, text: 'Connecting secure full-stack gateways...' },
    { threshold: 40, text: 'Resolving Java Spring Boot dependencies...' },
    { threshold: 65, text: 'Loading MongoDB & MySQL databases...' },
    { threshold: 85, text: 'Building user interface modules...' },
    { threshold: 98, text: 'System ready.' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + Math.floor(Math.random() * 4) + 1;
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500); // Small delay after hitting 100%
          return 100;
        }
        return next;
      });
    }, 45);

    return () => clearInterval(interval);
  }, [onComplete]);

  useEffect(() => {
    const matched = textSequence.find((t) => progress <= t.threshold);
    if (matched) {
      setLoadingText(matched.text);
    }
  }, [progress]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-space-black"
        exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
      >
        <div className="relative flex flex-col items-center max-w-md w-full px-6">
          {/* Glowing orbital design */}
          <div className="absolute w-64 h-64 border border-glow-purple/20 rounded-full animate-spin-slow flex items-center justify-center">
            <div className="w-56 h-56 border border-dashed border-glow-blue/20 rounded-full"></div>
          </div>
          
          {/* Logo / Monogram */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="mb-8 z-10"
          >
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-glow-purple to-glow-blue flex items-center justify-center p-[2px] glow-shadow-purple">
              <div className="w-full h-full rounded-2xl bg-space-black flex items-center justify-center">
                <span className="font-display text-3xl font-extrabold text-white tracking-widest">GS</span>
              </div>
            </div>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="font-display text-2xl font-bold tracking-wider text-white text-center mb-1"
          >
            GOWTHAM SAKKARAVARTHI
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 0.4 }}
            className="text-xs text-glow-purple tracking-widest uppercase font-semibold mb-8"
          >
            Java Full Stack Developer
          </motion.p>

          {/* Progress Bar Container */}
          <div className="w-full bg-white/5 h-[3px] rounded-full overflow-hidden mb-4 relative">
            <motion.div
              className="h-full bg-gradient-to-r from-glow-blue via-glow-purple to-glow-teal"
              style={{ width: `${progress}%` }}
              transition={{ ease: 'easeOut' }}
            ></motion.div>
          </div>

          {/* Bottom texts */}
          <div className="flex justify-between w-full text-xs text-slate-400 font-mono">
            <span className="animate-pulse">{loadingText}</span>
            <span className="text-glow-blue font-semibold">{progress}%</span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
