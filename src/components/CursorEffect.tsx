import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

export const CursorEffect: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; color: string; size: number }>>([]);

  useEffect(() => {
    let particleId = 0;
    const handleMove = (clientX: number, clientY: number, target?: HTMLElement) => {
      setMousePosition({ x: clientX, y: clientY });

      if (target) {
        const isClickable = target.tagName === 'BUTTON' || target.tagName === 'A' || target.closest('button') || target.closest('a');
        setIsPointer(!!isClickable);
      }

      // Add sparkling star particles frequently
      if (Math.random() < 0.8) {
        const colors = ['#8B5CF6', '#22D3EE', '#A78BFA', '#EC4899', '#F472B6', '#38BDF8'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        const size = 10 + Math.random() * 14; // 10px to 24px star size
        
        setParticles(prev => [
          ...prev.slice(-30), // keep last 30 for rich star trail
          { id: particleId++, x: clientX + (Math.random() * 20 - 10), y: clientY + (Math.random() * 20 - 10), color: randomColor, size }
        ]);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      handleMove(e.clientX, e.clientY, e.target as HTMLElement);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        handleMove(touch.clientX, touch.clientY, touch.target as HTMLElement);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);
    window.addEventListener('touchstart', handleTouchMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchstart', handleTouchMove);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {/* Cursor-Follow Soft Glow Blob (Desktop only) */}
      <motion.div
        animate={{
          x: mousePosition.x - 150,
          y: mousePosition.y - 150,
        }}
        transition={{ type: 'spring', stiffness: 120, damping: 30 }}
        className="absolute w-[300px] h-[300px] rounded-full bg-gradient-to-tr from-purple-600/20 via-cyan-500/15 to-pink-500/10 blur-[60px] pointer-events-none hidden md:block"
      />

      {/* Sparkling Star Trail Particles */}
      {particles.map(p => (
        <motion.div
          key={p.id}
          initial={{ opacity: 1, scale: 0.2, x: p.x - p.size/2, y: p.y - p.size/2, rotate: 0 }}
          animate={{
            opacity: 0,
            scale: [0.5, 1.2, 0.4],
            x: p.x - p.size/2 + (Math.random() * 50 - 25),
            y: p.y - p.size/2 + (Math.random() * 50 - 25),
            rotate: 180,
          }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="absolute"
          style={{ color: p.color }}
        >
          <Sparkles className="w-4 h-4 filter drop-shadow-[0_0_6px_currentColor]" style={{ width: `${p.size}px`, height: `${p.size}px` }} />
        </motion.div>
      ))}

      {/* Main Cursor Dot (Desktop only) */}
      <motion.div
        animate={{
          x: mousePosition.x - 6,
          y: mousePosition.y - 6,
          scale: isPointer ? 1.8 : 1,
        }}
        transition={{ type: 'spring', stiffness: 800, damping: 35 }}
        className="absolute w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_12px_#22D3EE] hidden md:block"
      />

      {/* Outer Glowing Ring (Desktop only) */}
      <motion.div
        animate={{
          x: mousePosition.x - 20,
          y: mousePosition.y - 20,
          scale: isPointer ? 1.4 : 1,
          borderColor: isPointer ? 'rgba(34, 211, 238, 0.8)' : 'rgba(139, 92, 246, 0.4)',
        }}
        transition={{ type: 'spring', stiffness: 350, damping: 25 }}
        className="absolute w-10 h-10 rounded-full border border-purple-500/40 backdrop-blur-[1px] hidden md:block"
      />
    </div>
  );
};

