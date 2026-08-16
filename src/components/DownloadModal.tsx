import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Download, ShieldCheck, Sparkles, Smartphone, QrCode } from 'lucide-react';

interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DownloadModal: React.FC<DownloadModalProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-lg glass-card rounded-[36px] p-8 border border-white/20 bg-[#0c0c18] shadow-2xl overflow-hidden"
          >
            {/* Background Glow */}
            <div className="absolute -top-24 -right-24 w-60 h-60 bg-purple-600/30 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-60 h-60 bg-cyan-500/30 rounded-full blur-3xl pointer-events-none" />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 z-30 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative z-10 text-center">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-purple-600 to-cyan-400 p-[1px] mx-auto mb-5 flex items-center justify-center shadow-lg">
                <div className="w-full h-full bg-[#0b0b16] rounded-2xl flex items-center justify-center">
                  <Smartphone className="w-7 h-7 text-cyan-400" />
                </div>
              </div>

              <span className="text-xs uppercase tracking-widest text-purple-400 font-bold mb-2 inline-block">
                Official Google Play Release
              </span>
              <h3 className="font-heading font-bold text-2xl sm:text-3xl text-white mb-3">
                Download Magic Calculator
              </h3>
              <p className="text-sm text-gray-300 mb-8 leading-relaxed">
                Click the download button below to instantly download <code className="text-cyan-400 font-mono font-bold">MagicCalculator-v1.0.apk</code> and install directly on your Android device.
              </p>

              {/* QR Code Simulation Box */}
              <div className="w-48 h-48 mx-auto bg-white p-4 rounded-3xl shadow-xl flex flex-col items-center justify-center mb-8 relative group">
                <div className="w-full h-full border-4 border-dashed border-gray-300 rounded-2xl flex flex-col items-center justify-center bg-gray-50">
                  <QrCode className="w-24 h-24 text-gray-900" />
                </div>
                <div className="absolute inset-0 bg-purple-900/90 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white p-4 text-xs font-semibold">
                  <Sparkles className="w-6 h-6 text-cyan-300 mb-2 animate-bounce" />
                  Ready to Install on Android 10+
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <a
                  href="/MagicCalculator-v1.0.apk"
                  download="MagicCalculator-v1.0.apk"
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-cyan-500 text-white font-bold text-sm shadow-lg shadow-purple-600/30 flex items-center justify-center gap-2 hover:opacity-95 transition-opacity"
                >
                  <Download className="w-4 h-4 text-cyan-200" />
                  Download APK (v1.0)
                </a>
                
                <button
                  onClick={onClose}
                  className="w-full py-3 rounded-2xl bg-white/5 border border-white/10 text-gray-300 font-semibold text-xs hover:bg-white/10 transition-colors"
                >
                  Back to Landing Page
                </button>
              </div>

              <div className="mt-6 flex items-center justify-center gap-2 text-xs text-emerald-400">
                <ShieldCheck className="w-4 h-4" /> Verified Secure APK • Play Protect Certified
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
