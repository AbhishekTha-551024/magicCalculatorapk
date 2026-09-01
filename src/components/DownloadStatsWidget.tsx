import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Download, TrendingUp, Clock, ChevronUp, ChevronDown } from 'lucide-react';
import { fetchLiveDownloadStats, subscribeToDownloads, DownloadStats } from '../utils/downloadTracker';

export const DownloadStatsWidget: React.FC = () => {
  const [stats, setStats] = useState<DownloadStats>({
    totalDownloads: 0,
    todayDownloads: 0,
    lastDownloadTime: 'No downloads yet',
  });
  const [expanded, setExpanded] = useState(false);
  const [justIncremented, setJustIncremented] = useState(false);

  useEffect(() => {
    // Initial fetch
    fetchLiveDownloadStats().then(setStats);

    // Subscribe to live download updates across the app
    const unsubscribe = subscribeToDownloads((newStats) => {
      setStats(newStats);
      setJustIncremented(true);
      setTimeout(() => setJustIncremented(false), 2500);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="fixed bottom-3 right-3 sm:bottom-4 sm:right-4 z-40 max-w-[calc(100vw-24px)] sm:max-w-xs font-sans">
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="mb-2 p-4 rounded-2xl bg-[#0e0e1c]/95 border border-purple-500/30 backdrop-blur-xl shadow-2xl shadow-purple-950/50 text-white"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-2.5 border-b border-white/10 mb-3">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-purple-300">Live Download Metrics</span>
              </div>
              <button
                onClick={() => setExpanded(false)}
                className="text-gray-400 hover:text-white transition-colors text-xs"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 gap-2 mb-3">
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                <div className="text-[10px] text-gray-400 font-medium">Total Downloads</div>
                <div className="text-lg font-bold font-mono text-cyan-400 flex items-center gap-1">
                  <Download className="w-3.5 h-3.5" />
                  {stats.totalDownloads.toLocaleString()}
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                <div className="text-[10px] text-gray-400 font-medium">Today's Installs</div>
                <div className="text-lg font-bold font-mono text-emerald-400 flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" />
                  +{stats.todayDownloads}
                </div>
              </div>
            </div>

            {/* Status Footer */}
            <div className="flex items-center justify-between text-[11px] text-gray-400">
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3 text-purple-400" />
                Last activity: <span className="text-gray-200">{stats.lastDownloadTime || 'No downloads yet'}</span>
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Trigger Pill */}
      <motion.button
        onClick={() => setExpanded(!expanded)}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className={`flex items-center gap-2.5 px-3.5 py-2 rounded-full border backdrop-blur-xl shadow-lg transition-all ${
          justIncremented
            ? 'bg-emerald-950/80 border-emerald-400/60 shadow-emerald-500/30 ring-2 ring-emerald-400/40'
            : 'bg-[#0f0f20]/90 border-purple-500/30 shadow-purple-950/40 hover:border-purple-400/60'
        }`}
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>

        <Download className="w-3.5 h-3.5 text-cyan-400" />
        
        <span className="text-xs font-medium text-gray-300">
          Downloads:{' '}
          <b className="text-white font-mono font-bold tracking-tight">
            {stats.totalDownloads.toLocaleString()}
          </b>
        </span>

        {justIncremented && (
          <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded-full font-bold animate-pulse">
            +1 New!
          </span>
        )}

        <span className="text-gray-400 ml-0.5">
          {expanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
        </span>
      </motion.button>
    </div>
  );
};
