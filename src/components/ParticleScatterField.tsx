import React from 'react';
import { motion } from 'motion/react';

export const ParticleScatterField: React.FC = () => {
  // Generate 45 radial scatter particles with varied angles, distances, sizes, and colors
  const particles = Array.from({ length: 45 }).map((_, i) => {
    // Radial distribution math from center
    const angle = (i / 45) * 360 + (Math.random() * 20 - 10);
    const distance = 80 + Math.random() * 380; // pixels from center
    const x = Math.cos((angle * Math.PI) / 180) * distance;
    const y = Math.sin((angle * Math.PI) / 180) * distance * 0.7; // slight vertical compression

    const size = 3 + Math.random() * 5; // 3px to 8px
    const rotation = Math.random() * 90 - 45; // -45deg to 45deg
    const duration = 3 + Math.random() * 4; // 3s to 7s
    const delay = Math.random() * 1.5;

    // Color palette mix: violet, cyan, fuchsia, blue, pink
    const colors = [
      'bg-purple-500',
      'bg-cyan-400',
      'bg-fuchsia-500',
      'bg-blue-500',
      'bg-pink-400',
    ];
    const color = colors[i % colors.length];

    return {
      id: i,
      x,
      y,
      size,
      rotation,
      duration,
      delay,
      color,
    };
  });

  return (
    <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden z-0">
      <div className="relative w-full max-w-7xl h-full flex items-center justify-center">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
            animate={{
              opacity: [0.3, 0.9, 0.3],
              scale: [0.8, 1.2, 0.8],
              x: [p.x * 0.8, p.x + (Math.random() * 20 - 10), p.x * 0.9],
              y: [p.y * 0.8, p.y + (Math.random() * 20 - 10), p.y * 0.9],
              rotate: [p.rotation, p.rotation + 45, p.rotation - 45],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: p.delay,
            }}
            style={{
              width: `${p.size}px`,
              height: `${p.size * 1.8}px`, // rice-grain shape
              borderRadius: '9999px',
            }}
            className={`absolute ${p.color} opacity-60 blur-[0.5px] shadow-[0_0_8px_rgba(168,85,247,0.4)]`}
          />
        ))}
      </div>
    </div>
  );
};
