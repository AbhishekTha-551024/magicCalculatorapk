import React, { useState, useEffect } from 'react';
import { Calculator, Sparkles, Download, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Magnetic } from './Magnetic';

interface NavbarProps {
  onOpenDownload: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenDownload }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Features', href: '#features' },
    { name: 'Demos', href: '#demos' },
    { name: 'How It Works', href: '#how-it-works' },
  ];

  const legalLinks = [
    { name: 'Privacy Policy', href: '/privacy.html' },
    { name: 'Terms of Service', href: '/terms.html' },
    { name: 'Refund Policy', href: '/refund.html' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-4 sm:pt-6">
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`max-w-7xl mx-auto rounded-2xl transition-all duration-300 ${
          scrolled
            ? 'glass-card bg-[#0b0b16]/80 py-3 px-6 shadow-2xl border-white/10'
            : 'bg-white/[0.02] border border-white/[0.06] py-4 px-6 backdrop-blur-md'
        } flex items-center justify-between`}
      >
        {/* Logo & Brand */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-fuchsia-500 to-cyan-400 p-[1px] flex items-center justify-center group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-[#0b0b16] rounded-xl flex items-center justify-center">
              <Calculator className="w-5 h-5 text-cyan-400 group-hover:rotate-12 transition-transform duration-300" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-600 to-cyan-400 opacity-50 blur-md -z-10 group-hover:opacity-80 transition-opacity" />
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-bold text-lg tracking-tight text-white flex items-center gap-1.5">
              Magic Calc <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            </span>
            <span className="text-[10px] text-purple-300/70 uppercase tracking-widest font-semibold">
              Vault & Toolkit
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors relative group py-1"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-purple-500 to-cyan-400 group-hover:w-full transition-all duration-300 rounded-full" />
            </a>
          ))}

          {/* Legal dropdown */}
          <div className="relative group">
            <button className="text-sm font-medium text-gray-400 hover:text-white transition-colors flex items-center gap-1 py-1">
              Legal
              <svg className="w-3 h-3 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </button>
            <div className="absolute right-0 top-full mt-2 w-44 rounded-xl bg-[#0b0b16]/95 border border-white/10 shadow-2xl backdrop-blur-xl opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all duration-200 z-50 py-1">
              {legalLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block px-4 py-2.5 text-sm text-gray-300 hover:text-cyan-400 hover:bg-white/5 transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="hidden sm:flex items-center gap-3">
          <Magnetic>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onOpenDownload}
              className="relative group overflow-hidden rounded-xl p-[1px] focus:outline-none"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-purple-600 via-fuchsia-500 to-cyan-400 rounded-xl animate-gradient" />
              <span className="relative px-5 py-2.5 bg-[#0b0b16] rounded-[11px] flex items-center gap-2 text-sm font-semibold text-white group-hover:bg-transparent transition-colors">
                <Download className="w-4 h-4 text-cyan-400 group-hover:text-white transition-colors" />
                Download
              </span>
            </motion.button>
          </Magnetic>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-gray-300 hover:text-white p-2 rounded-lg bg-white/5 border border-white/10"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </motion.nav>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="md:hidden max-w-7xl mx-auto mt-2 glass-card rounded-2xl p-6 bg-[#0b0b16]/95 backdrop-blur-2xl border border-white/10 shadow-2xl z-50 flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-gray-200 hover:text-cyan-400 py-2 border-b border-white/5 transition-colors"
              >
                {link.name}
              </a>
            ))}

            {/* Legal links in mobile menu */}
            <div className="border-t border-white/10 pt-3 mt-1">
              <p className="text-[10px] uppercase tracking-widest text-gray-500 font-semibold mb-2 px-0.5">Legal</p>
              {legalLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-sm text-gray-400 hover:text-cyan-400 py-1.5 transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDownload();
              }}
              className="w-full mt-2 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-semibold flex items-center justify-center gap-2 shadow-lg shadow-purple-500/25"
            >
              <Download className="w-4 h-4" />
              Download
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
