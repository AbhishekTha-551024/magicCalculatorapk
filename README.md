# 🪄 Magic Calculator — The Secret Vault & Magic Trick Toolkit

<div align="center">

![Magic Calculator Banner](https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop)

[![React 19](https://img.shields.io/badge/React-19.0.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.2.3-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4.1.14-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Android 10+](https://img.shields.io/badge/Android-10_to_15-3DDC84?style=for-the-badge&logo=android&logoColor=white)](https://www.android.com/)
[![Security](https://img.shields.io/badge/Encryption-AES--256-blueviolet?style=for-the-badge&logo=shield)](https://en.wikipedia.org/wiki/Advanced_Encryption_Standard)

<p align="center">
  <b>Numbers on the Surface. Magic Underneath.</b><br />
  An award-winning interactive landing page and showcase platform for <b>Magic Calculator</b> — the ultimate disguised secret vault and impromptu magic trick toolkit for Android.
</p>

</div>

---

## 📖 Table of Contents

- [✨ Overview](#-overview)
- [🌟 Key Features](#-key-features)
- [📱 Interactive Web Simulator & Easter Eggs](#-interactive-web-simulator--easter-eggs)
- [🎬 Video Reels & Showcase Assets](#-video-reels--showcase-assets)
- [🏗️ System Architecture & File Structure](#️-system-architecture--file-structure)
- [🛠️ Technology Stack & Dependencies](#️-technology-stack--dependencies)
- [🚀 Quick Start & Installation](#-quick-start--installation)
- [📦 Available Scripts](#-available-scripts)
- [🔐 Security & Privacy Architecture](#-security--privacy-architecture)
- [📄 License & Credits](#-license--credits)

---

## ✨ Overview

**Magic Calculator** is engineered to look, feel, and function exactly like a standard scientific calculator. To any casual observer, teacher, or friend, it is a fully functioning math tool. However, beneath the surface lies a fortress of privacy and a magician's toolkit:

1. **Disguised Military-Grade Vault**: Hide private photos, sensitive notes, crypto seed phrases, and files behind PIN codes and hardware gesture triggers.
2. **Impromptu Magic Performances**: Perform impossible mind-reading and card prediction tricks using device sensors, camera gesture detection, and magnetic field triggers.
3. **Decoy Passcode Protection**: Enter a secondary decoy PIN under duress to open a convincing empty calculator history while keeping the real vault hidden.

This repository contains the **full interactive showcase web application** built with React 19, Motion, and Tailwind CSS v4, complete with a bundled **Android APK binary** (`MagicCalculator-v1.0.apk`) and real feature demo videos.

---

## 🌟 Key Features

### 🛡️ 1. Hidden AES-256 Secret Vault
- Fully disguised behind standard mathematical calculation operations.
- Encrypted local sandbox storage for photos, credentials, and confidential notes.
- Zero battery drain in background with no suspicious app permissions requested.

### 📱 2. Accelerometer Shake-to-Unlock
- Hardware accelerometer sensor listener.
- Discreet physical shake flips between calculator mode and secret vault mode in under 100ms.
- Instant emergency lock when phone is placed face-down or moved abruptly.

### 🪄 3. Magic 3D Button Explosion Trick
- Impromptu card prediction routine.
- Pressing secret magician sequences scatters calculator buttons outward across 3D space with physics and rotation, revealing the spectator's selected card prediction instantly.

### 👁️ 4. Camera ML & Face Decoy
- Uses front-camera ML gesture and face recognition triggers.
- Automatically reverts to normal calculator interface if an unknown face is detected looking over your shoulder.

### 🧲 5. Magnetometer Sensor Easter Egg
- Detects proximity of small magnets (e.g., magnetic rings, phone accessories) near the top speaker to unlock developer diagnostics and secret magician settings.

### 🎨 6. 15+ Custom Calculator Skins
- Choose from minimalist dark mode, cyberpunk neon, scientific themes, and vintage retro skins so the app blends naturally onto any Android device.

---

## 📱 Interactive Web Simulator & Easter Eggs

The web application includes a live interactive phone mockup right on the hero section ([`src/components/Hero.tsx`](src/components/Hero.tsx)):

| Action | How to Trigger | Result |
| :--- | :--- | :--- |
| **Normal Calculation** | Tap numbers and `+`, `-`, `×`, `÷`, `=` | Performs full standard math calculations on screen |
| **Passcode Unlock** | Type `1337` and press `=` | Simulates vault unlock into **Photos**, **Notes**, and **Tricks** tabs |
| **Shake Phone** | Click the **"Shake Phone"** button | Triggers physical phone chassis shake and toggles Vault mode |
| **Magic Explode** | Click **"✨ Magic Explode"** | Scatters all calculator keys across space and reveals the **Ace of Spades** prediction |
| **Interactive Cursor** | Move mouse across screen | Generates floating fairy dust star trails and spring-reactive cursor glow |
| **Magnetic Pull** | Hover over any CTA button | Buttons magnetically gravitate toward the cursor using spring physics |

---

## 🎬 Video Reels & Showcase Assets

The project includes 4 pre-bundled 9:16 vertical video reels in the [`public/`](public/) directory, displayed in a modern Reel card layout:

| Video Asset | Title | Feature Demonstrated |
| :--- | :--- | :--- |
| [`public/video1.mp4`](public/video1.mp4) | **Shake-to-Unlock Secret Vault** | Demonstrates how a subtle physical shake transforms math calculation into an encrypted photo album |
| [`public/video2.mp4`](public/video2.mp4) | **Camera ML Mind Reading Trick** | Live performance of spectator card prediction using camera and sensor triggers |
| [`public/video3.mp4`](public/video3.mp4) | **Magnetometer Sensor Easter Egg** | Passing a neodymium magnet near the speaker to unlock hidden magician mode |
| [`public/video4.mp4`](public/video4.mp4) | **Decoy Passcode & Emergency Wipe** | Demonstrates entering decoy PIN to reveal a fake empty vault |
| [`public/MagicCalculator-v1.0.apk`](public/MagicCalculator-v1.0.apk) | **Android APK Binary** | Ready-to-install build for Android 10, 11, 12, 13, 14, and 15 |

---

## 🏗️ System Architecture & File Structure

```
magicCalculatorapk/
├── public/                     # Static media & APK binaries
│   ├── MagicCalculator-v1.0.apk # Compiled Android APK binary (22.8 MB)
│   ├── video1.mp4              # Reel 1 video file
│   ├── video2.mp4              # Reel 2 video file
│   ├── video3.mp4              # Reel 3 video file
│   ├── video4.mp4              # Reel 4 video file
│   └── README.md               # Video placement guide
├── src/
│   ├── components/             # Reusable UI component architecture
│   │   ├── BackgroundBlobs.tsx # Ambient multi-colored animated background glows
│   │   ├── CtaSection.tsx      # High-conversion bottom CTA banner
│   │   ├── CursorEffect.tsx    # Multi-colored sparkle star particles & cursor glow
│   │   ├── DemoVideos.tsx      # 9:16 video reel player grid with play/pause controls
│   │   ├── DownloadModal.tsx   # Modal with QR code & one-click APK download
│   │   ├── Features.tsx        # 6-card feature grid with glassmorphism hover effects
│   │   ├── Footer.tsx          # Mobile accordion / desktop 4-column footer with links
│   │   ├── Hero.tsx            # Interactive smartphone simulator & calculator
│   │   ├── HowItWorks.tsx      # 4-stage interactive step-by-step timeline
│   │   ├── Magnetic.tsx        # Spring physics cursor magnetism component
│   │   ├── Navbar.tsx          # Floating sticky glass navbar with mobile menu
│   │   └── ParticleScatterField.tsx # Ambient floating particle canvas simulation
│   ├── App.tsx                 # Root component composing layout and modal state
│   ├── index.css               # Design system tokens, keyframes, glassmorphism CSS
│   └── main.tsx                # Application mounting point
├── .env.example                # Sample environment configuration
├── index.html                  # HTML5 boilerplate & Google Fonts loader
├── metadata.json               # AI Studio project configuration metadata
├── package.json                # Project dependencies and script runner commands
├── tsconfig.json               # TypeScript strict configuration
└── vite.config.ts              # Vite 6 config with React & Tailwind plugins
```

---

## 🛠️ Technology Stack & Dependencies

### Core Frontend Framework
- **[React 19](https://react.dev/) (`v19.0.1`)**: Next-generation React with optimized rendering and concurrent features.
- **[TypeScript](https://www.typescriptlang.org/) (`v5.8.2`)**: Type-safe development with complete interface definitions.
- **[Vite 6](https://vitejs.dev/) (`v6.2.3`)**: Ultra-fast next-generation frontend build tool with HMR.

### Styling & Design System
- **[Tailwind CSS v4](https://tailwindcss.com/) (`v4.1.14`)**: Utilizing the new `@tailwindcss/vite` plugin for instant stylesheet compilation.
- **Custom Glassmorphism**: Tailored backdrop filters (`backdrop-blur-24px`), custom glow utilities (`glow-purple`, `glow-cyan`), and subtle grid masks.
- **Typography**: Google Fonts pairing — `Space Grotesk` for bold modern headings and `Inter` for crisp body copy.

### Motion & Micro-Interactions
- **[Motion](https://motion.dev/) (`v12.23.24`)**: Fluid UI state transitions, spring animations, and AnimatePresence component unmounting.
- **Particle Engine**: Dynamic randomized radial particles with color shifts and velocity vectors.
- **Fairy Dust Cursor**: Interactive particle system creating custom star trails matching cursor coordinates.

### Icons & Assets
- **[Lucide React](https://lucide.dev/) (`v0.546.0`)**: Crisp, lightweight SVG icons.

---

## 🚀 Quick Start & Installation

### Prerequisites
- [Node.js](https://nodejs.org/) (Version 18.0 or higher recommended)
- `npm` or `bun` / `pnpm` / `yarn`

### 1. Clone the Repository
```bash
git clone https://github.com/AbhishekTha-551024/magicCalculatorapk.git
cd magicCalculatorapk
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
Open your browser and navigate to:
```
http://localhost:3000
```

---

## 📦 Available Scripts

In the project directory, you can run:

| Command | Action |
| :--- | :--- |
| `npm run dev` | Runs the app in development mode on port `3000` (`--host=0.0.0.0`) |
| `npm run build` | Bundles the production-ready build to the `dist/` directory |
| `npm run preview` | Locally preview the production build |
| `npm run lint` | Runs TypeScript compiler type-checking (`tsc --noEmit`) |
| `npm run clean` | Cleans previous build artifacts and temporary files |

---

## 🔐 Security & Privacy Architecture

The underlying **Magic Calculator Android Architecture** adheres to zero-knowledge privacy principles:

```
┌─────────────────────────────────────────────────────────┐
│              User Launches Magic Calculator             │
└────────────────────────────┬────────────────────────────┘
                             │
            ┌────────────────┴────────────────┐
            ▼                                 ▼
   [ Normal Passcode / Math ]        [ Secret Code: 1337 / Shake ]
            │                                 │
            ▼                                 ▼
   Standard Calculator Output       AES-256 Decryption Engine
   (No file access granted)                   │
                                              ▼
                                 ┌─────────────────────────┐
                                 │   Encrypted Sandbox     │
                                 │  • Private Photos       │
                                 │  • Confidential Notes   │
                                 │  • Magician Toolkit     │
                                 └─────────────────────────┘
```

1. **Local Sandbox Isolation**: Vault files are never stored in unencrypted public gallery directories.
2. **Zero Plaintext Logs**: History logs in calculator mode strictly record mathematical equations and never disclose secret PIN entries.
3. **Decoy Vault System**: A secondary PIN opens a clean decoy vault to satisfy prying eyes while preserving true encrypted assets.

---

## 👨‍💻 Author & Lead Developer

<div align="center">

### **Abhishek Singh**
**Computer Science & Engineering** | *Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV), Bhopal (2022 – 2026)*

[![Email](https://img.shields.io/badge/Email-AbhishekSingh12%40gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:AbhishekSingh12@gmail.com)
[![Phone](https://img.shields.io/badge/Phone-%2B91_8815114272-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](tel:+918815114272)
[![GitHub](https://img.shields.io/badge/GitHub-AbhishekTha--551024-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/AbhishekTha-551024)

</div>

#### 🛠️ Technical Proficiencies & Skills:
- **Languages**: Java, JavaScript, SQL, HTML5, CSS3
- **Frameworks & Libraries**: React 19, TypeScript, Bootstrap, Tailwind CSS, Motion
- **Developer Tools**: Git, GitHub, Linux Shell, Vite, VS Code
- **Certifications**:
  - 🏆 *Web Development (Delta Batch)* — Apna College
  - 🏆 *Java & Data Structures & Algorithms (DSA)* — Apna College
  - 🏆 *Cybersecurity Essentials* — Cisco Networking Academy

---

## 📄 License & Credits

- **License**: Released under the [Apache-2.0 License](https://www.apache.org/licenses/LICENSE-2.0).
- **Creator**: Developed with passion by **Abhishek Singh** ([@AbhishekTha-551024](https://github.com/AbhishekTha-551024)).
- **Special Thanks**: Built with cutting-edge open-source tools including React, Vite, Tailwind CSS, Motion, and Google AI Studio.

---

<div align="center">
  <sub>Crafted with ❤️ for Android Innovators and Privacy Enthusiasts.</sub>
</div>
