import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Database, 
  Terminal, 
  Cpu, 
  Code, 
  Server, 
  GitBranch, 
  Globe, 
  Cloud,
  FileCode2,
  Boxes
} from 'lucide-react';

interface FloatingIcon {
  id: number;
  Icon: React.ComponentType<any>;
  size: number;
  x: number;
  y: number;
  duration: number;
  delay: number;
  color: string;
}

export const Background: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [icons, setIcons] = useState<FloatingIcon[]>([]);

  useEffect(() => {
    // Generate icons once on mount to avoid hydration mismatch and continuous changes
    const iconList = [
      Code, Database, Cpu, Terminal, Server, GitBranch, Globe, Cloud, FileCode2, Boxes
    ];
    const colors = [
      'text-glow-purple/20', 'text-glow-blue/20', 'text-glow-teal/15', 'text-indigo-500/15'
    ];
    
    const generated: FloatingIcon[] = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      Icon: iconList[i % iconList.length],
      size: Math.floor(Math.random() * 24) + 16, // size 16 to 40
      x: Math.random() * 100, // percentage x
      y: Math.random() * 100, // percentage y
      duration: Math.random() * 20 + 20, // 20s to 40s
      delay: Math.random() * -20, // start immediately
      color: colors[i % colors.length],
    }));
    setIcons(generated);

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 30, // move up to 30px
        y: (e.clientY / window.innerHeight - 0.5) * 30,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full -z-20 overflow-hidden bg-space-black select-none pointer-events-none">
      {/* Space Background Grid */}
      <div 
        className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.015)_1px,transparent_1px)] [background-size:24px_24px] opacity-70"
        style={{
          transform: `translate3d(${mousePosition.x * 0.3}px, ${mousePosition.y * 0.3}px, 0)`
        }}
      ></div>

      {/* Futuristic Nebula Glows */}
      <motion.div
        className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] rounded-full bg-gradient-to-br from-glow-purple to-transparent blur-[120px] opacity-25"
        animate={{
          x: [0, 30, -30, 0],
          y: [0, -40, 20, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{
          transform: `translate3d(${mousePosition.x * 0.5}px, ${mousePosition.y * 0.5}px, 0)`
        }}
      />
      <motion.div
        className="absolute -bottom-[20%] -right-[10%] w-[60%] h-[60%] rounded-full bg-gradient-to-br from-glow-blue to-transparent blur-[120px] opacity-20"
        animate={{
          x: [0, -40, 30, 0],
          y: [0, 30, -30, 0],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{
          transform: `translate3d(${mousePosition.x * 0.6}px, ${mousePosition.y * 0.6}px, 0)`
        }}
      />
      <motion.div
        className="absolute top-[40%] left-[30%] w-[40%] h-[40%] rounded-full bg-gradient-to-br from-glow-teal to-transparent blur-[140px] opacity-10"
        animate={{
          x: [0, 20, -10, 0],
          y: [0, 10, -20, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Floating Tech Icons */}
      {icons.map((item) => {
        const { Icon, id, size, x, y, duration, delay, color } = item;
        return (
          <motion.div
            key={id}
            className={`absolute ${color}`}
            style={{
              left: `${x}%`,
              top: `${y}%`,
              width: size,
              height: size,
            }}
            animate={{
              y: [0, -35, 0],
              x: [0, 15, 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: duration,
              delay: delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Icon size={size} strokeWidth={1.2} />
          </motion.div>
        );
      })}

      {/* Ambient noise or glow overlays */}
      <div className="absolute inset-0 bg-radial-gradient opacity-60"></div>
    </div>
  );
};
