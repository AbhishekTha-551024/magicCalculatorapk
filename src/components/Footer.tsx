import React, { useState, useEffect } from 'react';
import { Calculator, Sparkles, Heart, ChevronDown, Mail, Phone, GraduationCap, Code2, Award, ExternalLink, ShieldCheck, User, Download, TrendingUp, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { fetchLiveDownloadStats, subscribeToDownloads, trackDownload, DownloadStats } from '../utils/downloadTracker';

export const Footer: React.FC = () => {
  const [productOpen, setProductOpen] = useState(false);
  const [securityOpen, setSecurityOpen] = useState(false);
  const [stats, setStats] = useState<DownloadStats>({
    totalDownloads: 0,
    todayDownloads: 0,
    lastDownloadTime: 'No downloads yet',
  });

  useEffect(() => {
    fetchLiveDownloadStats().then(setStats);
    const unsubscribe = subscribeToDownloads(setStats);
    return () => unsubscribe();
  }, []);

  const skills = [
    'Java', 'JavaScript', 'SQL', 'Git', 'GitHub', 'Linux', 'HTML5', 'CSS3', 'Bootstrap', 'React', 'TypeScript'
  ];

  const certificates = [
    'Web Development (Delta Batch - Apna College)',
    'Java & Data Structures & Algorithms (Apna College)',
    'Cybersecurity (Cisco Academy)'
  ];

  return (
    <footer className="pt-16 pb-10 border-t border-white/10 relative z-10 bg-[#070712]/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Developer Highlight Profile Card */}
        <div className="glass-card rounded-2xl sm:rounded-3xl p-4 sm:p-8 border border-white/15 bg-gradient-to-br from-purple-950/40 via-[#0c0c1a] to-cyan-950/30 mb-8 sm:mb-12 shadow-2xl relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-48 sm:w-64 h-48 sm:h-64 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-48 sm:w-64 h-48 sm:h-64 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center relative z-10">
            
            {/* Developer Bio & Contact */}
            <div className="lg:col-span-6 space-y-3 sm:space-y-4">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-[11px] sm:text-xs font-semibold">
                <User className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-cyan-400" />
                Lead Developer & Creator
              </div>

              <div>
                <h3 className="font-heading font-bold text-xl sm:text-3xl text-white tracking-tight flex items-center gap-2">
                  Abhishek Singh
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" title="Available for opportunities" />
                </h3>
                <p className="text-xs sm:text-sm text-gray-300 mt-1 flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-purple-400 shrink-0" />
                  <span>Computer Science & Engineering • <b>RGPV Bhopal</b> (2022 – 2026)</span>
                </p>
              </div>

              {/* Contact Pill Buttons */}
              <div className="flex flex-col xs:flex-row flex-wrap items-stretch xs:items-center gap-2 sm:gap-3 pt-1 sm:pt-2">
                <a
                  href="mailto:AbhishekSingh12@gmail.com"
                  className="px-3 py-2 rounded-xl bg-white/5 hover:bg-purple-600/30 border border-white/10 hover:border-purple-500/50 text-white text-[11px] sm:text-xs font-medium flex items-center justify-center xs:justify-start gap-2 transition-all group shadow-sm"
                >
                  <Mail className="w-3.5 h-3.5 text-cyan-400 group-hover:scale-110 transition-transform" />
                  <span className="truncate">AbhishekSingh12@gmail.com</span>
                </a>

                <a
                  href="tel:+918815114272"
                  className="px-3 py-2 rounded-xl bg-white/5 hover:bg-cyan-600/30 border border-white/10 hover:border-cyan-500/50 text-white text-[11px] sm:text-xs font-medium flex items-center justify-center xs:justify-start gap-2 transition-all group shadow-sm"
                >
                  <Phone className="w-3.5 h-3.5 text-emerald-400 group-hover:scale-110 transition-transform" />
                  <span>+91 8815114272</span>
                </a>
              </div>
            </div>

            {/* Skills & Certifications Box */}
            <div className="lg:col-span-6 space-y-4 lg:border-l lg:border-white/10 lg:pl-8">
              {/* Skills Tags */}
              <div>
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-purple-300 font-bold mb-2.5">
                  <Code2 className="w-4 h-4 text-purple-400" />
                  Core Skills & Technologies
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-medium text-gray-200 hover:text-white hover:border-purple-500/50 hover:bg-purple-500/10 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Certifications List */}
              <div className="pt-2">
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-cyan-300 font-bold mb-2">
                  <Award className="w-4 h-4 text-cyan-400" />
                  Certificates & Training
                </div>
                <ul className="space-y-1.5 text-xs text-gray-300">
                  {certificates.map((cert, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>

        {/* 4-column footer links */}
        <div className="flex flex-col lg:grid lg:grid-cols-4 gap-8 mb-8">
          
          {/* 1. App Info */}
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

          {/* 2. Direct Contact Card */}
          <div className="space-y-3">
            <h4 className="font-heading font-semibold text-sm text-white uppercase tracking-wider">Get in Touch</h4>
            <p className="text-xs text-gray-400">Reach out for project collaboration, mobile app development, or inquiries.</p>
            <div className="space-y-2">
              <a
                href="mailto:AbhishekSingh12@gmail.com"
                className="w-full py-2.5 px-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-purple-500/50 flex items-center justify-between text-xs text-gray-200 hover:text-white transition-all group"
              >
                <span className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-purple-400" /> AbhishekSingh12@gmail.com
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-gray-400 group-hover:text-cyan-400 transition-colors" />
              </a>
              <a
                href="tel:+918815114272"
                className="w-full py-2.5 px-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-500/50 flex items-center justify-between text-xs text-gray-200 hover:text-white transition-all group"
              >
                <span className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-emerald-400" /> +91 8815114272
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-gray-400 group-hover:text-cyan-400 transition-colors" />
              </a>
            </div>
          </div>

          {/* 3. Product Links */}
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
              <ul className="space-y-2.5 text-sm text-gray-400 leading-relaxed">
                <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#demos" className="hover:text-white transition-colors">Magic Demos</a></li>
                <li><a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a></li>
                <li><a href="/Magic Calculator.apk" download="Magic Calculator.apk" onClick={() => trackDownload('footer_product_link')} className="hover:text-cyan-300 transition-colors flex items-center gap-1">Download APK <span className="text-[10px] px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">v3.0</span></a></li>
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
                  <ul className="space-y-2.5 text-sm text-gray-400 leading-relaxed pt-2 border-t border-white/5">
                    <li><a href="#features" className="hover:text-white transition-colors block">Features</a></li>
                    <li><a href="#demos" className="hover:text-white transition-colors block">Magic Demos</a></li>
                    <li><a href="#how-it-works" className="hover:text-white transition-colors block">How It Works</a></li>
                    <li><a href="/Magic Calculator.apk" download="Magic Calculator.apk" onClick={() => trackDownload('footer_mobile_link')} className="hover:text-cyan-300 transition-colors block">Download APK</a></li>
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 4. Security Links */}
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
              <ul className="space-y-2.5 text-sm text-gray-400 leading-relaxed">
                <li className="flex items-center gap-1.5 text-gray-400"><ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> AES-256 Encryption</li>
                <li><span className="text-gray-400">Local Sandbox Storage</span></li>
                <li><span className="text-gray-400">Zero Log Privacy</span></li>
                <li><span className="text-gray-400">Play Protect Certified</span></li>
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
                  <ul className="space-y-2.5 text-sm text-gray-400 leading-relaxed pt-2 border-t border-white/5">
                    <li className="flex items-center gap-1.5 text-gray-400"><ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> AES-256 Encryption</li>
                    <li><span className="text-gray-400 block">Local Sandbox Storage</span></li>
                    <li><span className="text-gray-400 block">Zero Log Privacy</span></li>
                    <li><span className="text-gray-400 block">Play Protect Certified</span></li>
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Small Inner Bottom Section: Live Download Analytics Bar */}
        <div className="mt-8 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-purple-950/30 via-[#0b0b18] to-cyan-950/30 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 shadow-xl">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-cyan-400 shrink-0">
              <Activity className="w-4 h-4" />
            </div>
            <div className="text-left">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-xs font-bold text-white uppercase tracking-wider">Live APK Download Counter</span>
              </div>
              <p className="text-[11px] text-gray-400">Real-time sync on every user install and click</p>
            </div>
          </div>

          <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-4 sm:gap-6 pt-3 sm:pt-0 border-t sm:border-t-0 border-white/10">
            <div className="text-left sm:text-right">
              <div className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold">Total Downloads</div>
              <div className="text-xl sm:text-2xl font-black font-mono text-cyan-300 flex items-center gap-1.5 justify-start sm:justify-end">
                <Download className="w-4 h-4 text-cyan-400" />
                {stats.totalDownloads.toLocaleString()}
              </div>
            </div>

            <div className="h-8 w-px bg-white/10"></div>

            <div className="text-left sm:text-right">
              <div className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold">Today's Installs</div>
              <div className="text-xl sm:text-2xl font-black font-mono text-emerald-400 flex items-center gap-1 justify-start sm:justify-end">
                <TrendingUp className="w-4 h-4" />
                +{stats.todayDownloads}
              </div>
            </div>

            <a
              href="/Magic Calculator.apk"
              download="Magic Calculator.apk"
              onClick={() => trackDownload('footer_bottom_bar')}
              className="hidden md:flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-purple-600/30 hover:bg-purple-600/50 border border-purple-500/40 text-cyan-200 text-xs font-semibold transition-all hover:scale-105"
            >
              <Download className="w-3.5 h-3.5" />
              Download APK
            </a>
          </div>
        </div>

        {/* Bottom Divider */}
        <div className="my-6 border-t border-white/10"></div>

        {/* Copyright & Developer Credit */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400 text-center">
          <div>
            © {new Date().getFullYear()} Magic Calculator. Designed & Developed by <b className="text-white">Abhishek Singh</b>.
          </div>
          <div className="flex items-center justify-center gap-1">
            Crafted with <Heart className="w-3.5 h-3.5 text-pink-500 fill-pink-500 mx-0.5" /> for Android Innovators.
          </div>
        </div>

      </div>
    </footer>
  );
};
