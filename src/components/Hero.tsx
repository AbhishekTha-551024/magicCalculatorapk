import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Download, Play, Lock, Unlock, Shield, Smartphone, Image as ImageIcon, FileText, RefreshCw, Zap, CheckCircle2, Star } from 'lucide-react';
import { Magnetic } from './Magnetic';


interface HeroProps {
  onOpenDownload: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenDownload }) => {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isExploded, setIsExploded] = useState(false);
  const [calcDisplay, setCalcDisplay] = useState('0');
  const [prevValue, setPrevValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [clearOnNext, setClearOnNext] = useState(false);
  const [vaultTab, setVaultTab] = useState<'photos' | 'notes' | 'tricks'>('photos');
  const [shakeAnimation, setShakeAnimation] = useState(false);
  const [displayedText1, setDisplayedText1] = useState('');
  const [displayedText2, setDisplayedText2] = useState('');
  const [cursorPhase, setCursorPhase] = useState<0 | 1 | 2>(1);

  useEffect(() => {
    const text1 = "The Calculator That";
    const text2 = "Isn't Just a Calculator.";
    let i = 0;
    let timer1: NodeJS.Timeout;
    let timer2: NodeJS.Timeout;

    const type1 = () => {
      if (i <= text1.length) {
        setDisplayedText1(text1.substring(0, i));
        i++;
        timer1 = setTimeout(type1, 55);
      } else {
        setCursorPhase(2);
        let j = 0;
        const type2 = () => {
          if (j <= text2.length) {
            setDisplayedText2(text2.substring(0, j));
            j++;
            timer2 = setTimeout(type2, 55);
          } else {
            setCursorPhase(0);
          }
        };
        setTimeout(type2, 300);
      }
    };

    type1();

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  // Calculator button handler
  const handleCalcInput = (val: string) => {
    if (isUnlocked || isExploded) return;

    if (val === 'C') {
      setCalcDisplay('0');
      setPrevValue(null);
      setOperation(null);
      return;
    }

    if (['+', '-', '×', '÷'].includes(val)) {
      setPrevValue(parseFloat(calcDisplay));
      setOperation(val);
      setClearOnNext(true);
      return;
    }

    if (val === '=') {
      if (calcDisplay === '1337' || (prevValue === 1337 && operation === null)) {
        triggerUnlock();
        return;
      }
      if (prevValue !== null && operation !== null) {
        const current = parseFloat(calcDisplay);
        let result = 0;
        switch (operation) {
          case '+': result = prevValue + current; break;
          case '-': result = prevValue - current; break;
          case '×': result = prevValue * current; break;
          case '÷': result = current !== 0 ? prevValue / current : 0; break;
        }
        setCalcDisplay(String(result));
        setPrevValue(null);
        setOperation(null);
        setClearOnNext(true);
      }
      return;
    }

    // Number or dot
    if (calcDisplay === '0' || clearOnNext) {
      setCalcDisplay(val);
      setClearOnNext(false);
    } else {
      if (calcDisplay.length < 9) {
        setCalcDisplay(calcDisplay + val);
      }
    }
  };

  const triggerUnlock = () => {
    setShakeAnimation(true);
    setTimeout(() => {
      setShakeAnimation(false);
      setIsUnlocked(true);
    }, 400);
  };

  const triggerShakeGesture = () => {
    setShakeAnimation(true);
    setTimeout(() => {
      setShakeAnimation(false);
      setIsUnlocked(!isUnlocked);
      setIsExploded(false);
    }, 500);
  };

  const triggerExplosionTrick = () => {
    setIsExploded(!isExploded);
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Copy & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card border border-purple-500/30 bg-purple-500/10 mb-6">
              <Sparkles className="w-4 h-4 text-cyan-400 animate-spin" style={{ animationDuration: '4s' }} />
              <span className="text-xs font-semibold tracking-wide text-purple-200">
                #1 Hidden Vault & Trick Toolkit for Android
              </span>
            </div>

            {/* Main Headline with Typewriter Effect */}
            <h1 className="font-heading text-3xl xs:text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1] mb-4 sm:mb-6 min-h-[2.8em] xs:min-h-[2.4em] sm:min-h-[2.2em]">
              <span className="block text-white">
                {displayedText1}
                {cursorPhase === 1 && (
                  <span className="inline-block w-1.5 h-[0.8em] bg-cyan-400 ml-1 animate-pulse align-middle" />
                )}
              </span>
              <span className="block mt-1 bg-gradient-to-r from-purple-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
                {displayedText2}
                {cursorPhase === 2 && (
                  <span className="inline-block w-1.5 h-[0.8em] bg-cyan-400 ml-1 animate-pulse align-middle" />
                )}
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-xl text-gray-300 max-w-xl mb-6 sm:mb-8 font-normal leading-relaxed">
              Numbers on the Surface. <span className="text-cyan-400 font-semibold">Magic Underneath.</span>
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto mb-8 sm:mb-10">
              <Magnetic>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={onOpenDownload}
                  className="w-full sm:w-auto px-7 py-3.5 sm:px-8 sm:py-4 rounded-2xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-cyan-500 text-white font-bold text-sm sm:text-base shadow-xl shadow-purple-600/30 flex items-center justify-center gap-3 group relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <Download className="w-5 h-5 text-cyan-200 group-hover:translate-y-0.5 transition-transform" />
                  Download APK
                </motion.button>
              </Magnetic>

              <Magnetic>
                <motion.a
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  href="#demos"
                  className="w-full sm:w-auto px-6 py-3.5 sm:px-7 sm:py-4 rounded-2xl glass-card hover:bg-white/10 text-white font-semibold text-sm sm:text-base flex items-center justify-center gap-2.5 transition-colors border border-white/10"
                >
                  <Play className="w-4 h-4 text-purple-400 fill-purple-400" />
                  Watch Magic Demo
                </motion.a>
              </Magnetic>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 text-xs sm:text-sm text-gray-400 border-t border-white/10 pt-5 sm:pt-6 w-full">
              <div className="flex items-center gap-2">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-400" />
                  ))}
                </div>
                <span className="font-semibold text-white">4.9/5</span>
                <span className="text-[11px] sm:text-xs text-gray-400">(50k+ Reviews)</span>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2">
                <Shield className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cyan-400" />
                <span>AES-256 Encrypted</span>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2">
                <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-purple-400" />
                <span>Zero Battery Drain</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 0.95 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center relative w-full mt-6 lg:mt-0"
          >
            {/* Glowing Backdrop behind phone */}
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/30 to-cyan-500/30 rounded-3xl blur-3xl -z-10 scale-90 animate-pulse-slow" />

            {/* Phone Outer Chassis */}
            <motion.div
              animate={shakeAnimation ? { x: [-10, 10, -10, 10, 0], y: [-5, 5, -5, 5, 0] } : {}}
              transition={{ duration: 0.4 }}
              className="relative w-[290px] xs:w-[320px] sm:w-[350px] h-[550px] xs:h-[590px] sm:h-[680px] bg-[#0e0e1a] rounded-[42px] sm:rounded-[48px] p-2.5 sm:p-3 border-4 border-white/15 shadow-[0_25px_60px_-15px_rgba(124,58,237,0.4)]"
            >
              {/* Phone Speaker Notch */}
              <div className="absolute top-6 left-1/2 -translate-x-1/2 w-28 h-5 bg-black rounded-full z-30 flex items-center justify-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
                <div className="w-10 h-1 bg-white/20 rounded-full" />
              </div>

              {/* Phone Screen Container */}
              <div className="w-full h-full bg-[#070710] rounded-[38px] overflow-hidden flex flex-col relative border border-white/10">
                
                {/* Status Bar */}
                <div className="pt-3 px-6 flex justify-between items-center text-xs text-gray-400 font-medium z-20">
                  <span>9:41</span>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[10px] text-emerald-400 font-semibold">{isUnlocked ? 'VAULT OPEN' : 'CALC MODE'}</span>
                  </div>
                </div>

                {/* Top Control Toggle Banner for Demo */}
                <div className="px-3 py-2 bg-white/5 border-b border-white/10 flex items-center justify-between text-xs z-20 gap-2">
                  <button
                    onClick={triggerExplosionTrick}
                    className={`px-2.5 py-1 rounded-lg border transition-all flex items-center gap-1 font-semibold ${
                      isExploded
                        ? 'bg-fuchsia-600 border-fuchsia-400 text-white shadow-lg shadow-fuchsia-600/40'
                        : 'bg-fuchsia-600/20 border-fuchsia-500/40 text-fuchsia-300 hover:bg-fuchsia-600/40'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5 animate-spin" />
                    {isExploded ? 'Reassemble' : '✨ Magic Explode'}
                  </button>
                  <button
                    onClick={triggerShakeGesture}
                    className="px-2.5 py-1 rounded-lg bg-purple-600/40 border border-purple-500/40 text-purple-200 hover:bg-purple-600/60 transition-colors flex items-center gap-1 font-semibold"
                  >
                    <Smartphone className="w-3.5 h-3.5 animate-bounce" />
                    Shake Phone
                  </button>
                </div>

                {/* Screen Content: Either Calculator or Secret Vault */}
                <AnimatePresence mode="wait">
                  {!isUnlocked ? (
                    // CALCULATOR MODE
                    <motion.div
                      key="calculator"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex-1 flex flex-col justify-end p-5 pb-8 relative overflow-hidden"
                    >
                      {/* Explosion Magic Overlay Display if exploded */}
                      {isExploded && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          className="absolute inset-x-5 top-12 bottom-20 bg-gradient-to-br from-purple-950/90 via-[#0f0b1e]/95 to-cyan-950/90 rounded-3xl border-2 border-fuchsia-500/50 p-6 flex flex-col items-center justify-center text-center z-30 shadow-2xl backdrop-blur-xl"
                        >
                          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(236,72,153,0.3)_0%,transparent_70%)] animate-pulse" />
                          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-fuchsia-600 to-cyan-400 p-[1px] mb-4 flex items-center justify-center shadow-lg shadow-fuchsia-600/50">
                            <div className="w-full h-full bg-[#0b0b16] rounded-2xl flex items-center justify-center">
                              <span className="text-2xl">♠️</span>
                            </div>
                          </div>
                          <h4 className="font-heading font-bold text-xl text-white mb-1">
                            ACE OF SPADES
                          </h4>
                          <p className="text-xs text-fuchsia-300 mb-4 font-mono">
                            MAGIC BUTTON EXPLOSION TRICK
                          </p>
                          <p className="text-[11px] text-gray-300 leading-relaxed mb-6">
                            The calculator buttons physically scattered across space, revealing your spectator's chosen card prediction instantly!
                          </p>
                          <button
                            onClick={triggerExplosionTrick}
                            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-bold text-xs shadow-lg shadow-purple-600/30 hover:scale-105 transition-transform"
                          >
                            🪄 Reassemble Keypad
                          </button>
                        </motion.div>
                      )}

                      <div className="text-right mb-6 px-2">
                        <div className="text-xs text-purple-400 font-mono mb-1">
                          {isExploded ? '✨ MAGIC TRICK ACTIVE' : (prevValue !== null && operation ? `${prevValue} ${operation}` : 'Standard Math')}
                        </div>
                        <div className="font-heading text-5xl font-light text-white tracking-tight truncate">
                          {isExploded ? '♠️ A' : calcDisplay}
                        </div>
                        <div className="text-[11px] text-gray-500 mt-1">
                          {isExploded ? 'Buttons scattered in 3D space!' : 'Hint: Type 1337 or click ✨ Magic Explode'}
                        </div>
                      </div>

                      {/* Keypad Grid with Explosion Motion */}
                      <div className="grid grid-cols-4 gap-2.5 relative">
                        {[
                          ['C', '±', '%', '÷'],
                          ['7', '8', '9', '×'],
                          ['4', '5', '6', '-'],
                          ['1', '2', '3', '+'],
                          ['0', '.', '=']
                        ].flat().map((btn, idx) => {
                          const isOperator = ['÷', '×', '-', '+', '='].includes(btn);
                          const isSpecial = ['C', '±', '%'].includes(btn);
                          const isZero = btn === '0';

                          // Generate pseudo-random scatter offsets for explosion effect
                          const randomX = ((idx * 37) % 180) - 90;
                          const randomY = ((idx * 53) % 140) - 70;
                          const randomRotate = (idx * 45) % 360;

                          return (
                            <motion.button
                              key={idx}
                              animate={isExploded ? {
                                x: randomX,
                                y: randomY,
                                rotate: randomRotate,
                                scale: 0.1,
                                opacity: 0
                              } : {
                                x: 0,
                                y: 0,
                                rotate: 0,
                                scale: 1,
                                opacity: 1
                              }}
                              transition={{ duration: 0.5, delay: idx * 0.01 }}
                              onClick={() => handleCalcInput(btn)}
                              className={`${isZero ? 'col-span-2' : ''} h-14 rounded-2xl font-heading text-lg font-medium flex items-center justify-center transition-all active:scale-95 ${
                                isOperator
                                  ? 'bg-gradient-to-tr from-purple-600 to-cyan-500 text-white shadow-lg shadow-purple-600/30'
                                  : isSpecial
                                  ? 'bg-white/10 text-cyan-300 hover:bg-white/15'
                                  : 'bg-white/5 text-white hover:bg-white/10 border border-white/5'
                              }`}
                            >
                              {btn}
                            </motion.button>
                          );
                        })}
                      </div>
                    </motion.div>
                  ) : (
                    // SECRET VAULT MODE
                    <motion.div
                      key="vault"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="flex-1 flex flex-col p-4 overflow-y-auto"
                    >
                      {/* Vault Header */}
                      <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center">
                            <Unlock className="w-4 h-4 text-emerald-400" />
                          </div>
                          <div>
                            <h3 className="font-heading font-bold text-sm text-white">Secure Vault</h3>
                            <p className="text-[10px] text-emerald-400">Encrypted AES-256</p>
                          </div>
                        </div>
                        <button
                          onClick={() => setIsUnlocked(false)}
                          className="px-2.5 py-1 rounded-lg bg-white/10 text-xs text-gray-300 hover:text-white hover:bg-white/20 transition-colors flex items-center gap-1"
                        >
                          <Lock className="w-3 h-3" /> Lock
                        </button>
                      </div>

                      {/* Vault Tabs */}
                      <div className="grid grid-cols-3 gap-1.5 bg-white/5 p-1 rounded-xl mb-4">
                        <button
                          onClick={() => setVaultTab('photos')}
                          className={`py-1.5 text-xs font-semibold rounded-lg flex items-center justify-center gap-1 transition-colors ${
                            vaultTab === 'photos' ? 'bg-purple-600 text-white shadow' : 'text-gray-400 hover:text-white'
                          }`}
                        >
                          <ImageIcon className="w-3 h-3" /> Photos
                        </button>
                        <button
                          onClick={() => setVaultTab('notes')}
                          className={`py-1.5 text-xs font-semibold rounded-lg flex items-center justify-center gap-1 transition-colors ${
                            vaultTab === 'notes' ? 'bg-purple-600 text-white shadow' : 'text-gray-400 hover:text-white'
                          }`}
                        >
                          <FileText className="w-3 h-3" /> Notes
                        </button>
                        <button
                          onClick={() => setVaultTab('tricks')}
                          className={`py-1.5 text-xs font-semibold rounded-lg flex items-center justify-center gap-1 transition-colors ${
                            vaultTab === 'tricks' ? 'bg-purple-600 text-white shadow' : 'text-gray-400 hover:text-white'
                          }`}
                        >
                          <Sparkles className="w-3 h-3" /> Tricks
                        </button>
                      </div>

                      {/* Tab Content */}
                      <div className="flex-1 overflow-y-auto space-y-3">
                        {vaultTab === 'photos' && (
                          <div className="grid grid-cols-2 gap-2">
                            {[1, 2, 3, 4].map((item) => (
                              <div key={item} className="aspect-square rounded-xl bg-white/5 border border-white/10 overflow-hidden relative group flex items-center justify-center">
                                <div className="absolute inset-0 bg-gradient-to-tr from-purple-900/50 to-cyan-900/50 flex items-center justify-center text-xs text-purple-200 font-medium">
                                  Secret #{item}
                                </div>
                                <div className="absolute bottom-1 right-1 bg-black/60 px-1.5 py-0.5 rounded text-[9px] text-emerald-400 flex items-center gap-0.5">
                                  <Lock className="w-2.5 h-2.5" /> Encrypted
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {vaultTab === 'notes' && (
                          <div className="space-y-2">
                            <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                              <div className="text-xs font-bold text-white mb-1">Wifi & Crypto Seed Keys</div>
                              <p className="text-[11px] text-gray-400">Never share your secret backup seed words with anyone...</p>
                              <div className="mt-2 text-[10px] text-purple-400 font-mono">Updated 2 mins ago</div>
                            </div>
                            <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                              <div className="text-xs font-bold text-white mb-1">Gift Ideas 2026</div>
                              <p className="text-[11px] text-gray-400">Surprise trip planning for anniversary...</p>
                              <div className="mt-2 text-[10px] text-purple-400 font-mono">Updated yesterday</div>
                            </div>
                          </div>
                        )}

                        {vaultTab === 'tricks' && (
                          <div className="space-y-2">
                            <div className="p-3 rounded-xl bg-purple-600/10 border border-purple-500/30 flex items-center justify-between">
                              <div>
                                <div className="text-xs font-bold text-white">Shake-to-Lock</div>
                                <p className="text-[10px] text-gray-300">Instantly lock when phone moves</p>
                              </div>
                              <div className="w-8 h-4 rounded-full bg-purple-600 p-0.5 flex items-center justify-end">
                                <div className="w-3 h-3 rounded-full bg-white" />
                              </div>
                            </div>
                            <div className="p-3 rounded-xl bg-cyan-600/10 border border-cyan-500/30 flex items-center justify-between">
                              <div>
                                <div className="text-xs font-bold text-white">Camera Face Decoy</div>
                                <p className="text-[10px] text-gray-300">Show fake calculator on stranger face</p>
                              </div>
                              <div className="w-8 h-4 rounded-full bg-cyan-600 p-0.5 flex items-center justify-end">
                                <div className="w-3 h-3 rounded-full bg-white" />
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Home Indicator Bar */}
                <div className="py-2 flex justify-center bg-transparent">
                  <div className="w-32 h-1 bg-white/30 rounded-full" />
                </div>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
