# Bhoomika Bhatt — Interactive 3D Portfolio

An immersive, interactive 3D space-station portfolio built with **Next.js (App Router)**, **React 19**, **TypeScript**, **Three.js / React Three Fiber**, **Tailwind CSS v4**, and **Framer Motion**, paired with a complete **Classic 2D Portfolio** and structured **2D Case Studies**.

---

## Key Features

- **Cinematic Intro Screen (`IntroScene`)**: Introduces Bhoomika Bhatt with direct options to **"Enter My Universe"** or **"View Classic Portfolio"**.
- **Interactive 3D Orbital Workspace (`UniverseExperience`)**:
  - Procedural cosmic space environment with starfield, atmospheric lighting, and a ringed planet outside the panoramic station window.
  - **Workstation (About Me)**: Interactive desk and procedural Swift/SwiftUI monitor.
  - **Floating Project Artifacts**: Clickable 3D orbital objects for **B-Easy**, **SafeHer**, and **LumaCare** with hover states, camera focus transitions, and project previews.
  - **Station Beacons & Comm Console**: Direct 3D access to **Experience**, **Skills & Technologies**, and **Contact**.
  - **Accessible HUD Dock**: Persistent keyboard-accessible navigation dock, camera reset, and motion pause/resume toggle.
- **Dedicated 2D Case Studies (`/projects/[slug]`)**:
  - **01 — B-Easy**: Voice and text-based business operations iOS app for shopkeepers (unreleased / in active development).
  - **02 — SafeHer**: Apple Swift Student Challenge 2026 interactive iOS safety playground (clearly distinguishing implemented playground features from future connected concepts).
  - **03 — LumaCare**: Personal wellbeing iOS application with completed UI screens.
- **Classic 2D Portfolio (`ClassicPortfolio`)**: Complete alternative 2D editorial portfolio sharing the same verified data, with one-click switching between 3D Universe and Classic View.
- **Responsive & Accessible**:
  - Dedicated 2D orbital experience (`MobileOrbitalView`) on mobile viewports and when WebGL is unavailable.
  - Native `<dialog>` modal panels (`CosmicDialog`) with keyboard/Escape support and `overscroll-behavior: contain`.
  - Respects `prefers-reduced-motion` across CSS, Framer Motion, and Three.js render loops.

---

## Technology Stack

- **Framework**: Next.js 16 (App Router, Turbopack)
- **Language**: TypeScript 5, React 19
- **3D & Graphics**: Three.js, `@react-three/fiber` v9, `@react-three/drei` v10
- **Styling & Animation**: Tailwind CSS v4, Framer Motion 13, Lucide React

---

## Project Structure

```text
src/
├── app/
│   ├── globals.css               # Cosmic palette tokens, dialog & reduced-motion styles
│   ├── layout.tsx                # Root layout & Google Fonts (Geist, Instrument Serif)
│   ├── page.tsx                  # View switcher (Intro / 3D Universe / Classic View)
│   └── projects/[slug]/page.tsx  # Static-generated (SSG) case study routes
├── components/
│   ├── universe/                 # Modular 3D scene, camera manager, intro & mobile fallback
│   ├── panels/                   # Native <dialog> panels & project preview modal
│   ├── sections/                 # Classic 2D portfolio sections
│   ├── projects/                 # PhoneFrame, ScreenTrio, ProjectGallery, LogoIdentity
│   ├── ClassicPortfolio.tsx
│   ├── Navbar.tsx
│   └── ProjectDetail.tsx
└── data/
    ├── siteConfig.ts             # Verified identity, links, and navigation
    ├── projects.ts               # Verified project & case study data
    ├── experience.ts             # Infosys & Apple iOS Development Centre experience
    └── skills.ts                 # Categorized technical skills
```

---

## Local Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Type-check, lint, and build for production**:
   ```bash
   npx tsc --noEmit && npm run lint && npm run build
   ```
