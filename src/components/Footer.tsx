import React, { useState } from 'react';
import { Calculator, Sparkles, Heart, ChevronDown, Instagram, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Footer: React.FC = () => {
  const [productOpen, setProductOpen] = useState(false);
  const [securityOpen, setSecurityOpen] = useState(false);

  return (
    <footer className="pt-12 pb-8 border-t border-white/10 relative z-10 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Stack vertically on mobile, 4-column grid on desktop */}
        <div className="flex flex-col lg:grid lg:grid-cols-4 gap-8 mb-8">
          
          {/* 1. App Name + Tagline + Version Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 to-cyan-400 p-[1px] flex items-center justify-center shadow-md">
                <div className="w-full h-full bg-[#0b0b16] rounded-xl flex items-center justify-center">
                  <Calculator className="w-4 h-4 text-cyan-400" />
                </div>
              </div>
              <span className="font-heading font-bold text-lg text-white">Magic Calculator</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              The ultimate disguised secret vault and magic trick toolkit for Android. Crafted with precision, security, and award-winning design.
            </p>
            <div className="flex items-center gap-2 text-xs text-purple-400 font-mono">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> Version 3.4.2 • Built for Android 10+
            </div>
          </div>

          {/* 2. Instagram CTA Card (Prominent on mobile & desktop) */}
          <div className="space-y-3">
            <h4 className="font-heading font-semibold text-sm text-white uppercase tracking-wider">Connect</h4>
            <p className="text-xs text-gray-400">Follow our Instagram for daily magic trick tutorials and app updates.</p>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-14 rounded-2xl bg-gradient-to-r from-purple-600/20 via-pink-600/20 to-cyan-600/20 border border-purple-500/30 px-4 flex items-center justify-between text-white hover:border-purple-500/60 hover:shadow-lg hover:shadow-purple-500/10 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 to-pink-500 flex items-center justify-center text-white shadow-md">
                  <Instagram className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <span className="block text-xs font-bold text-white group-hover:text-purple-300 transition-colors">@MagicCalculatorApp</span>
                  <span className="block text-[10px] text-gray-400">128K+ Magic Followers</span>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all" />
            </a>
          </div>

          {/* 3. Product Links (Accordion on mobile, regular list on desktop) */}
          <div className="border border-white/10 lg:border-none rounded-2xl lg:rounded-none bg-black/20 lg:bg-transparent overflow-hidden">
            <button
              onClick={() => setProductOpen(!productOpen)}
              className="w-full h-12 lg:h-auto px-4 lg:px-0 flex items-center justify-between lg:cursor-default"
            >
              <h4 className="font-heading font-semibold text-sm text-white uppercase tracking-wider">Product</h4>
              <motion.div
                animate={{ rotate: productOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="lg:hidden text-gray-400"
              >
                <ChevronDown className="w-4 h-4" />
              </motion.div>
            </button>
            
            <div className="hidden lg:block mt-3">
              <ul className="space-y-3 text-sm text-gray-400 leading-loose">
                <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#demos" className="hover:text-white transition-colors">Magic Demos</a></li>
                <li><a href="#screenshots" className="hover:text-white transition-colors">App Preview</a></li>
                <li><a href="#download" className="hover:text-white transition-colors">Download APK</a></li>
              </ul>
            </div>

            <AnimatePresence>
              {productOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="lg:hidden overflow-hidden px-4 pb-4"
                >
                  <ul className="space-y-3 text-sm text-gray-400 leading-loose pt-2 border-t border-white/5">
                    <li><a href="#features" className="hover:text-white transition-colors block">Features</a></li>
                    <li><a href="#demos" className="hover:text-white transition-colors block">Magic Demos</a></li>
                    <li><a href="#screenshots" className="hover:text-white transition-colors block">App Preview</a></li>
                    <li><a href="#download" className="hover:text-white transition-colors block">Download APK</a></li>
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 4. Security Links (Accordion on mobile, regular list on desktop) */}
          <div className="border border-white/10 lg:border-none rounded-2xl lg:rounded-none bg-black/20 lg:bg-transparent overflow-hidden">
            <button
              onClick={() => setSecurityOpen(!securityOpen)}
              className="w-full h-12 lg:h-auto px-4 lg:px-0 flex items-center justify-between lg:cursor-default"
            >
              <h4 className="font-heading font-semibold text-sm text-white uppercase tracking-wider">Security</h4>
              <motion.div
                animate={{ rotate: securityOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="lg:hidden text-gray-400"
              >
                <ChevronDown className="w-4 h-4" />
              </motion.div>
            </button>
            
            <div className="hidden lg:block mt-3">
              <ul className="space-y-3 text-sm text-gray-400 leading-loose">
                <li><span className="text-gray-400">AES-256 Encryption</span></li>
                <li><span className="text-gray-400">Local Sandbox</span></li>
                <li><span className="text-gray-400">Firebase Auth</span></li>
                <li><span className="text-gray-400">Privacy Policy</span></li>
              </ul>
            </div>

            <AnimatePresence>
              {securityOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="lg:hidden overflow-hidden px-4 pb-4"
                >
                  <ul className="space-y-3 text-sm text-gray-400 leading-loose pt-2 border-t border-white/5">
                    <li><span className="text-gray-400 block">AES-256 Encryption</span></li>
                    <li><span className="text-gray-400 block">Local Sandbox</span></li>
                    <li><span className="text-gray-400 block">Firebase Auth</span></li>
                    <li><span className="text-gray-400 block">Privacy Policy</span></li>
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Bottom Divider */}
        <div className="my-8 border-t border-white/10"></div>

        {/* Copyright & Crafted with Love */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500 text-center">
          <div>
            © {new Date().getFullYear()} Magic Calculator Inc. All rights reserved.
          </div>
          <div className="flex items-center justify-center gap-1">
            Crafted with <Heart className="w-3.5 h-3.5 text-pink-500 fill-pink-500 mx-0.5" /> for Android Innovators.
          </div>
        </div>

      </div>
    </footer>
  );
};

