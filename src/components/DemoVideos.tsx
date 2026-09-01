import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, Sparkles, Eye, Heart, FolderOpen } from 'lucide-react';

export const DemoVideos: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState<Record<number, boolean>>({});
  const [isMuted, setIsMuted] = useState<Record<number, boolean>>({});
  const videoRefs = useRef<Record<number, HTMLVideoElement | null>>({});

  const reels = [
    {
      id: 1,
      title: "Shake-to-Unlock Secret Vault",
      views: "128K",
      likes: "14.2K",
      category: "Secret Feature",
      gradient: "from-purple-600/40 via-indigo-600/30 to-blue-600/40",
      description: "Watch how a subtle shake of the phone instantly transforms a standard math calculation into an encrypted private photo album.",
      videoSrc: "/video1.mp4"
    },
    {
      id: 2,
      title: "Camera ML Mind Reading Trick",
      views: "245K",
      likes: "32.8K",
      category: "Magic Trick",
      gradient: "from-fuchsia-600/40 via-purple-600/30 to-cyan-600/40",
      description: "Perform an impossible card prediction trick using front camera face recognition and sensor triggers disguised as calculator inputs.",
      videoSrc: "/video2.mp4"
    },
    {
      id: 3,
      title: "Magnetometer Sensor Easter Egg",
      views: "98K",
      likes: "9.5K",
      category: "Hardware Hack",
      gradient: "from-cyan-600/40 via-teal-600/30 to-emerald-600/40",
      description: "Passing a small neodymium magnet near the top speaker unlocks the developer diagnostics and hidden magician mode.",
      videoSrc: "/video3.mp4"
    },
    {
      id: 4,
      title: "Decoy Passcode & Emergency Wipe",
      views: "182K",
      likes: "24.1K",
      category: "Security",
      gradient: "from-amber-600/40 via-orange-600/30 to-red-600/40",
      description: "Enter your secondary decoy passcode to show an empty vault while keeping your true encrypted files safely hidden.",
      videoSrc: "/video4.mp4"
    }
  ];

  const togglePlay = (id: number) => {
    const videoEl = videoRefs.current[id];
    if (videoEl) {
      if (videoEl.paused) {
        videoEl.play().then(() => {
          setIsPlaying(prev => ({ ...prev, [id]: true }));
        }).catch(() => {});
      } else {
        videoEl.pause();
        setIsPlaying(prev => ({ ...prev, [id]: false }));
      }
    }
  };

  return (
    <section id="demos" className="py-16 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-[11px] uppercase tracking-widest text-purple-400 font-bold mb-2 inline-block">
              Video Demos & Tutorials
            </span>
            <h2 className="font-heading text-2xl sm:text-4xl font-bold text-white tracking-tight mb-3">
              See the Magic in Action
            </h2>
            <p className="text-gray-300 text-xs sm:text-sm">
              Place your custom videos (<code className="text-cyan-400 font-mono">video1.mp4</code>, <code className="text-cyan-400 font-mono">video2.mp4</code>, <code className="text-cyan-400 font-mono">video3.mp4</code>) in the <code className="text-purple-400 font-mono">public/</code> folder to play them directly on the cards!
            </p>
          </motion.div>
        </div>

        {/* Horizontal Scroll on Mobile / 4-column Grid on Desktop */}
        <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 overflow-x-auto pb-4 sm:pb-6 sm:overflow-visible no-scrollbar px-4 sm:px-0 max-w-7xl mx-auto snap-x snap-mandatory touch-pan-x">
          {reels.map((reel) => {
            const playing = isPlaying[reel.id];
            return (
              <motion.div
                key={reel.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: reel.id * 0.1 }}
                className="group relative flex-shrink-0 w-[230px] xs:w-[260px] sm:w-auto flex justify-center snap-center"
              >
                {/* Vertical Phone Reel Card */}
                <div 
                  className="w-full rounded-2xl bg-[#0e0e1a] border border-white/15 overflow-hidden relative shadow-xl hover:border-purple-500/80 transition-all duration-300 flex flex-col group/card hover:shadow-purple-500/20 hover:shadow-2xl"
                >
                  {/* Vertical Video Player Container (9:16 Phone Aspect) */}
                  <div className="relative w-full aspect-[9/16] overflow-hidden bg-black">
                    <video
                      ref={el => { videoRefs.current[reel.id] = el; }}
                      src={reel.videoSrc}
                      loop
                      controls={playing}
                      playsInline
                      onPlay={() => setIsPlaying(prev => ({ ...prev, [reel.id]: true }))}
                      onPause={() => setIsPlaying(prev => ({ ...prev, [reel.id]: false }))}
                      className="absolute inset-0 w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                    
                    {/* Fallback gradient background if video file isn't found */}
                    <div className={`absolute inset-0 bg-gradient-to-tr ${reel.gradient} opacity-90 pointer-events-none -z-10`} />
                    <div className="absolute inset-0 bg-black/30 backdrop-blur-[0.5px] pointer-events-none -z-10" />

                    {/* Category & Views Badge */}
                    <div className="absolute top-2.5 left-2.5 right-2.5 sm:top-3 sm:left-3 sm:right-3 flex items-center justify-between z-20 pointer-events-none">
                      <span className="text-[8px] sm:text-[9px] font-semibold px-2 py-0.5 rounded-full bg-black/75 backdrop-blur-md text-cyan-300 border border-white/10">
                        {reel.category}
                      </span>
                      <div className="flex items-center gap-1 text-[9px] sm:text-[10px] text-white/90 bg-black/75 backdrop-blur-md px-1.5 sm:px-2 py-0.5 rounded-full border border-white/10">
                        <Eye className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-cyan-400" /> {reel.views}
                      </div>
                    </div>

                    {/* Center Play Button Overlay (hidden when playing) */}
                    {!playing && (
                      <div 
                        onClick={() => togglePlay(reel.id)}
                        className="absolute inset-0 flex items-center justify-center z-20 cursor-pointer group/btn"
                      >
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/25 backdrop-blur-md border border-white/40 flex items-center justify-center text-white group-hover/btn:scale-110 group-hover/btn:bg-purple-600 transition-all shadow-2xl">
                          <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-white translate-x-0.5" />
                        </div>
                      </div>
                    )}

                    {/* Fallback Display if video file needs to be placed */}
                    <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center p-3 sm:p-4 text-center pointer-events-none -z-20">
                      <FolderOpen className="w-8 h-8 sm:w-12 sm:h-12 text-purple-400 mb-1.5 sm:mb-2 animate-bounce" />
                      <p className="text-[10px] sm:text-[11px] font-semibold text-white mb-0.5 sm:mb-1 truncate max-w-full">
                        {reel.videoSrc}
                      </p>
                      <p className="text-[8px] sm:text-[9px] text-gray-400">
                        Place in public/
                      </p>
                    </div>

                    {/* Bottom Floating Title on Thumbnail */}
                    {!playing && (
                      <div className="absolute bottom-0 inset-x-0 p-2.5 sm:p-3 bg-gradient-to-t from-black/95 via-black/70 to-transparent z-20 pointer-events-none">
                        <h3 className="font-heading font-bold text-xs sm:text-sm text-white mb-1 leading-tight line-clamp-2">
                          {reel.title}
                        </h3>
                        <div className="flex items-center justify-between text-[9px] sm:text-[10px] text-gray-300">
                          <span className="flex items-center gap-1 text-pink-400 font-semibold">
                            <Heart className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-pink-400" /> {reel.likes}
                          </span>
                          <span className="text-cyan-300 font-medium flex items-center gap-1">
                            Play
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};



