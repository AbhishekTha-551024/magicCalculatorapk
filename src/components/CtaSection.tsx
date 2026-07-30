import React from 'react';
import { motion } from 'motion/react';
import { Download, Star, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import { Magnetic } from './Magnetic';

interface CtaSectionProps {
  onOpenDownload: () => void;
}

export const CtaSection: React.FC<CtaSectionProps> = ({ onOpenDownload }) => {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glass-card rounded-[40px] p-8 sm:p-16 border border-white/15 relative overflow-hidden bg-gradient-to-br from-purple-900/30 via-[#0c0c18] to-cyan-950/40 shadow-[0_20px_80px_rgba(124,58,237,0.3)] text-center"
        >
          {/* Background Ambient Glow */}
          <div className="absolute -top-32 -left-32 w-80 h-80 bg-purple-600/30 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-cyan-500/30 rounded-full blur-[100px] pointer-events-none" />

          <div className="max-w-3xl mx-auto relative z-10">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-cyan-300 mb-6 text-xs font-semibold">
              <Sparkles className="w-4 h-4 text-cyan-400 animate-spin" style={{ animationDuration: '4s' }} />
              Available for Android 10, 11, 12, 13, 14 & 15
            </div>

            <h2 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6">
              Unlock the Magic <br />
              <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
                On Your Device Today.
              </span>
            </h2>

            <p className="text-gray-300 text-base sm:text-lg mb-10 leading-relaxed">
              Join over 100,000+ users who trust Magic Calculator for complete file privacy and impromptu magic performances. Free on Google Play Store.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <Magnetic>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={onOpenDownload}
                  className="w-full sm:w-auto px-9 py-4 rounded-2xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-cyan-500 text-white font-bold text-base shadow-xl shadow-purple-600/40 flex items-center justify-center gap-3 group relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <Download className="w-5 h-5 text-cyan-200 group-hover:translate-y-0.5 transition-transform" />
                  Download
                </motion.button>
              </Magnetic>
            </div>

            {/* Trust Points */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-white/10 text-xs sm:text-sm text-gray-300">
              <div className="flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>No Ads in Vault Mode</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>100% Offline Privacy Option</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Star className="w-4 h-4 text-amber-400 fill-amber-400 shrink-0" />
                <span>Rated 4.9 Stars on Google Play</span>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
};
