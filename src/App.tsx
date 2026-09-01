/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BackgroundBlobs } from './components/BackgroundBlobs';
import { CursorEffect } from './components/CursorEffect';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { HowItWorks } from './components/HowItWorks';
import { DemoVideos } from './components/DemoVideos';
import { CtaSection } from './components/CtaSection';
import { Footer } from './components/Footer';
import { DownloadModal } from './components/DownloadModal';
import { DownloadStatsWidget } from './components/DownloadStatsWidget';

export default function App() {
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a0a12] text-white relative selection:bg-purple-500 selection:text-white overflow-x-hidden font-sans">
      {/* Magical Fairy Dust Cursor Effect */}
      <CursorEffect />

      {/* Background Ambient Glow and Gradients */}
      <BackgroundBlobs />

      {/* Floating Glass Navbar */}
      <Navbar onOpenDownload={() => setDownloadModalOpen(true)} />

      {/* Main Sections */}
      <main className="relative z-10">
        <Hero onOpenDownload={() => setDownloadModalOpen(true)} />
        <DemoVideos />
        <Features />
        <HowItWorks />
        <CtaSection onOpenDownload={() => setDownloadModalOpen(true)} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Download / Play Store Modal */}
      <DownloadModal
        isOpen={downloadModalOpen}
        onClose={() => setDownloadModalOpen(false)}
      />

      {/* Small Floating Live Download Counter Status Bar */}
      <DownloadStatsWidget />
    </div>
  );
}
