import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Download, ShieldCheck, Sparkles, Smartphone, QrCode } from 'lucide-react';
import { trackDownload } from '../utils/downloadTracker';

interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DownloadModal: React.FC<DownloadModalProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 15 }}
            className="relative w-full max-w-sm sm:max-w-md glass-card rounded-3xl sm:rounded-[36px] p-5 sm:p-8 border border-white/20 bg-[#0c0c18] shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto"
          >
            {/* Background Glow */}
            <div className="absolute -top-24 -right-24 w-48 sm:w-60 h-48 sm:h-60 bg-purple-600/30 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-48 sm:w-60 h-48 sm:h-60 bg-cyan-500/30 rounded-full blur-3xl pointer-events-none" />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-3.5 right-3.5 sm:top-5 sm:right-5 z-30 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <div className="relative z-10 text-center">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-tr from-purple-600 to-cyan-400 p-[1px] mx-auto mb-3 sm:mb-4 flex items-center justify-center shadow-lg">
                <div className="w-full h-full bg-[#0b0b16] rounded-xl sm:rounded-2xl flex items-center justify-center">
                  <Smartphone className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-400" />
                </div>
              </div>

              <span className="text-[10px] sm:text-xs uppercase tracking-wider text-purple-400 font-bold mb-1.5 inline-block">
                Official Google Play Release
              </span>
              <h3 className="font-heading font-bold text-lg sm:text-2xl text-white mb-2 leading-tight">
                Download Magic Calculator
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 mb-4 sm:mb-6 leading-relaxed max-w-xs mx-auto">
                Click download below to get <code className="text-cyan-400 font-mono font-bold">Magic Calculator.apk</code> and install on Android.
              </p>

              {/* QR Code Simulation Box */}
              <div className="w-28 h-28 sm:w-36 sm:h-36 mx-auto bg-white p-2.5 sm:p-3 rounded-2xl shadow-xl flex flex-col items-center justify-center mb-4 sm:mb-6 relative group">
                <div className="w-full h-full border-2 sm:border-4 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center bg-gray-50">
                  <QrCode className="w-16 h-16 sm:w-20 sm:h-20 text-gray-900" />
                </div>
                <div className="absolute inset-0 bg-purple-900/95 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white p-2 text-[10px] sm:text-xs font-semibold text-center">
                  <Sparkles className="w-4 h-4 text-cyan-300 mb-1 animate-bounce" />
                  Android 10+ Ready
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 sm:space-y-3">
                <a
                  href="/Magic Calculator.apk"
                  download="Magic Calculator.apk"
                  onClick={() => trackDownload('download_modal')}
                  className="w-full py-3 sm:py-3.5 rounded-xl sm:rounded-2xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-cyan-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-purple-600/30 flex items-center justify-center gap-2 hover:opacity-95 transition-opacity"
                >
                  <Download className="w-4 h-4 text-cyan-200" />
                  Download APK
                </a>
                
                <button
                  onClick={onClose}
                  className="w-full py-2.5 sm:py-3 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10 text-gray-300 font-semibold text-xs hover:bg-white/10 transition-colors"
                >
                  Back to Landing Page
                </button>
              </div>

              <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] sm:text-xs text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5" /> Verified Secure APK • Play Protect Certified
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
