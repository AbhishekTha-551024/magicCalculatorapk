import React from 'react';
import { motion } from 'motion/react';
import { Lock, Smartphone, Camera, Magnet, Palette, Cloud, ShieldCheck, Zap } from 'lucide-react';

export const Features: React.FC = () => {
  const features = [
    {
      icon: <Lock className="w-6 h-6 text-purple-400" />,
      title: "Hidden Secret Vault",
      description: "Disguised behind a fully functioning math calculator. Your private photos, confidential notes, and sensitive files remain completely invisible to anyone else.",
      badge: "AES-256",
      gradient: "from-purple-500/20 to-indigo-500/20"
    },
    {
      icon: <Smartphone className="w-6 h-6 text-cyan-400" />,
      title: "Shake-to-Unlock",
      description: "Utilizes device accelerometer sensors. A discreet physical shake or custom gesture instantly locks the vault or flips between decoy mode and secret mode.",
      badge: "Sensor Magic",
      gradient: "from-cyan-500/25 to-blue-500/10"
    },
    {
      icon: <Camera className="w-6 h-6 text-fuchsia-400" />,
      title: "Camera & Gesture Tricks",
      description: "Perform mind-blowing impromptu magic tricks using front camera ML gesture detection and face recognition triggers known only to you.",
      badge: "ML Powered",
      gradient: "from-fuchsia-500/20 to-pink-500/10"
    },
    {
      icon: <Magnet className="w-6 h-6 text-amber-400" />,
      title: "Magnetometer Triggers",
      description: "Pass a small magnet near your phone's sensor area to trigger secret macros, instant lockdown, or hidden magician reveal routines.",
      badge: "Hardware API",
      gradient: "from-amber-500/20 to-orange-500/10"
    },
    {
      icon: <Palette className="w-6 h-6 text-emerald-400" />,
      title: "Themed Calculator Skins",
      description: "Choose from 15+ gorgeous calculator themes—from sleek minimalist dark mode to vintage scientific calculators—so it blends in seamlessly.",
      badge: "15+ Skins",
      gradient: "from-emerald-500/20 to-teal-500/10"
    },
    {
      icon: <Cloud className="w-6 h-6 text-sky-400" />,
      title: "Secure Cloud Sync",
      description: "Optional end-to-end encrypted backup powered by Firebase. Access your vault securely across your Android devices without fear of data loss.",
      badge: "Cloud Backup",
      gradient: "from-sky-500/20 to-indigo-500/10"
    }
  ];

  return (
    <section id="features" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs uppercase tracking-widest text-purple-400 font-bold mb-3 inline-block">
              Unmatched Capabilities
            </span>
            <h2 className="font-heading text-3xl sm:text-5xl font-bold text-white tracking-tight mb-4">
              Designed for Secrecy. <br />
              <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
                Engineered for Magic.
              </span>
            </h2>
            <p className="text-gray-400 text-base sm:text-lg">
              Every feature is built with privacy-first architecture and buttery-smooth animations to deliver an elite user experience.
            </p>
          </motion.div>
        </div>

        {/* Features Grid / Horizontal Scroll on Mobile */}
        <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6 overflow-x-auto pb-4 sm:pb-6 sm:overflow-visible no-scrollbar px-3 sm:px-0">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card glass-card-hover rounded-2xl sm:rounded-3xl p-4 sm:p-7 relative overflow-hidden group flex flex-col justify-between border border-white/10 flex-shrink-0 w-[230px] sm:w-auto"
            >
              {/* Radial gradient glow on hover */}
              <div className={`absolute -right-12 -top-12 w-40 h-40 bg-gradient-to-br ${feature.gradient} rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none`} />

              <div>
                {/* Top Icon & Badge */}
                <div className="flex items-center justify-between mb-4 sm:mb-6">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner">
                    {feature.icon}
                  </div>
                  <span className="text-[10px] sm:text-xs font-semibold px-2.5 py-0.5 sm:py-1 rounded-full bg-white/5 border border-white/10 text-purple-300">
                    {feature.badge}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-heading font-bold text-base sm:text-xl text-white mb-2 sm:mb-3 group-hover:text-cyan-300 transition-colors">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6">
                  {feature.description}
                </p>
              </div>

              {/* Bottom Subtle Action or Tag */}
              <div className="pt-3 sm:pt-4 border-t border-white/5 flex items-center justify-between text-[11px] sm:text-xs text-gray-500 font-medium">
                <span className="flex items-center gap-1 text-purple-400">
                  <ShieldCheck className="w-3.5 h-3.5" /> Verified Secure
                </span>
                <span className="group-hover:translate-x-1 transition-transform text-cyan-400 font-semibold">
                  Learn more →
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
