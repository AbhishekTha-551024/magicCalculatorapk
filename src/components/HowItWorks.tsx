import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator, Smartphone, Unlock, Eye, ArrowRight } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      step: "01",
      title: "Looks Like a Normal Calculator",
      subtitle: "Zero Suspicion",
      description: "To anyone glancing at your phone, Magic Calculator is a fully working scientific and standard calculator app. Even math teachers won't suspect a thing.",
      icon: <Calculator className="w-6 h-6 text-cyan-400" />,
      previewTitle: "Standard Math Interface",
      previewContent: "125 × 4 = 500"
    },
    {
      step: "02",
      title: "Enter Secret Passcode or Shake",
      subtitle: "Hidden Triggers",
      description: "Type your secret 4-digit PIN followed by '=', or give your phone a subtle physical shake detected by the accelerometer sensor.",
      icon: <Smartphone className="w-6 h-6 text-purple-400" />,
      previewTitle: "Passcode Entered: [ 1 3 3 7 ]",
      previewContent: "⚡ Sensor Triggered!"
    },
    {
      step: "03",
      title: "Military-Grade Vault Unlocks",
      subtitle: "Instant Transformation",
      description: "In less than 100 milliseconds, the calculator interface morphs into your encrypted personal vault with zero lag or visual stutter.",
      icon: <Unlock className="w-6 h-6 text-emerald-400" />,
      previewTitle: "AES-256 Decrypted",
      previewContent: "Access Granted to 4 Folders"
    },
    {
      step: "04",
      title: "Access Photos, Notes & Tricks",
      subtitle: "Absolute Privacy",
      description: "Browse your hidden media gallery, secret notes, or launch camera-based magic trick routines to amaze friends anytime, anywhere.",
      icon: <Eye className="w-6 h-6 text-fuchsia-400" />,
      previewTitle: "Secret Gallery & Magic Toolkit",
      previewContent: "Ready for Action"
    }
  ];

  return (
    <section id="how-it-works" className="py-24 relative bg-gradient-to-b from-transparent via-purple-950/10 to-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs uppercase tracking-widest text-cyan-400 font-bold mb-3 inline-block">
              Seamless Mechanics
            </span>
            <h2 className="font-heading text-3xl sm:text-5xl font-bold text-white tracking-tight mb-4">
              How Magic Calculator Works
            </h2>
            <p className="text-gray-400 text-base sm:text-lg">
              Four intuitive steps from everyday calculation to completely private vault access.
            </p>
          </motion.div>
        </div>

        {/* Steps Grid / Interactive Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Steps List */}
          <div className="lg:col-span-6 space-y-4">
            {steps.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                onClick={() => setActiveStep(idx)}
                className={`p-4 sm:p-6 rounded-2xl cursor-pointer transition-all duration-300 border ${
                  activeStep === idx
                    ? 'glass-card bg-white/[0.07] border-purple-500/50 shadow-[0_10px_30px_rgba(124,58,237,0.2)]'
                    : 'bg-white/[0.02] border-white/5 hover:bg-white/[0.04]'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                    activeStep === idx ? 'bg-purple-600/30 border border-purple-500/50' : 'bg-white/5'
                  }`}>
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-mono font-bold text-purple-400">{item.step} — {item.subtitle}</span>
                      {activeStep === idx && (
                        <span className="text-xs font-semibold text-cyan-400 flex items-center gap-1">
                          Active View <ArrowRight className="w-3 h-3" />
                        </span>
                      )}
                    </div>
                    <h3 className="font-heading font-bold text-lg text-white mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Interactive Step Preview Panel */}
          <div className="lg:col-span-6 flex justify-center">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="w-full max-w-md h-[360px] sm:h-[420px] glass-card rounded-3xl p-5 sm:p-8 border border-white/15 flex flex-col justify-between relative overflow-hidden bg-gradient-to-br from-purple-950/30 via-slate-900/60 to-cyan-950/30 shadow-2xl"
            >
              <div className="absolute top-0 right-0 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs font-mono text-purple-300 uppercase tracking-widest">
                    Demo Step {steps[activeStep].step} of 04
                  </span>
                  <div className="w-3 h-3 rounded-full bg-cyan-400 animate-ping" />
                </div>

                <div className="space-y-3 mb-6">
                  <span className="text-xs px-3 py-1 rounded-full bg-purple-500/20 text-purple-200 border border-purple-500/30 font-semibold">
                    {steps[activeStep].previewTitle}
                  </span>
                  <h4 className="font-heading font-bold text-2xl text-white">
                    {steps[activeStep].title}
                  </h4>
                  <p className="text-gray-300 text-sm">
                    {steps[activeStep].description}
                  </p>
                </div>
              </div>

              {/* Simulated UI Card inside preview */}
              <div className="p-4 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-600/30 flex items-center justify-center text-purple-300">
                    {steps[activeStep].icon}
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 font-medium">Illustrative preview — not live app data</div>
                    <div className="text-sm font-bold text-white font-mono">{steps[activeStep].previewContent}</div>
                  </div>
                </div>
                <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400 font-bold text-xs">
                  ✓
                </div>
              </div>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
};
