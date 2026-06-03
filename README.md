# COSMIC // 3D Solar System Explorer & Diagnostic Laboratory

A premium, interactive 3D web application mapping the celestial orbits and physical telemetry profiles of our solar neighborhood. Designed with a NASA and SpaceX control-room aesthetic, **COSMIC** provides real-time physics-scaled orbital simulations, comparison analytics, and space academy boarding exams.

🚀 **[Live Simulation Portal](https://solar-system-explorer-3d.vercel.app/)**

---

## Key Features

### 🌌 Immersive 3D space field

- **Dynamic Nebula Shader**: A GPU-accelerated custom shader using Fractional Brownian Motion (fBm) noise to render swirling violet, cyan, and magenta deep-space clouds.
- **Drifting Space Dust**: An independent particle points geometry overlay simulating glowing micro-debris floating in 3D space with parallax rotation.
- **Interactive Orbit Tracks**: Semi-translucent circular orbital lanes that dynamically brighten and pulse when a celestial body is hovered or targeted.

### 🪐 Procedural Celestial Bodies

- **Canvas-Generated Textures**: To avoid loading megabytes of static image textures, planet surfaces (like Earth's green/brown continents and Jupiter's storm bands with the Great Red Spot) are rendered procedurally on HTML5 canvas buffers during initialization.
- **Atmospheric Fresnel Glow**: Vertex and fragment shaders that evaluate camera angles to render smooth glowing atmospheric scatter shells around Earth, Venus, Mars, and Neptune.
- **Saturn & Uranus Ring Systems**: Flat ring geometries mapped with concentric transparency gradients that render realistic dust bands and a sharp Cassini Division.
- **Dynamic Clouds**: A separate cloud shell sphere wrapping the Earth that rotates independently of the planet's axis.

### 📊 Laboratory Control HUD & Analytics

- **Simulation Time Dial**: Playback controls (Play, Pause, and multipliers of 1x, 10x, 100x, 1000x) that dilate time, alongside a ticking UTC space clock.
- **Diagnostics Sidebar**: Slides in from the right to display physical vectors, atmosphere bars, and chronological logs of historical space missions (Viking, Voyager, Cassini, Perseverance, etc.).
- **Fuzzy Autocomplete Search**: Floating search bar projecting matching suggestion dropdowns that automatically aligns the camera target for a cinematic sweep focus.
- **Comparative Analysis Board**: Side-by-side comparison portal rendering two live 3D canvasses rotating in sync, comparative data tables, and custom relative bar charts mapping size, gravity, moon counts, and temperature spreads.
- **Academy Boarding Exam**: A gamified multiple-choice quiz validating space telemetry knowledge. Earn rank badges from _Academy Cadet_ up to _Grand Commander_ with persistent high-scores.

---

## Technology Stack

- **Core Framework**: React (v19) + Vite (v8)
- **3D Engine**: Three.js (v184)
- **React-3D Bindings**: React Three Fiber (v9) & Drei (v10)
- **Styling**: Tailwind CSS (v4) & PostCSS
- **Transitions & Routing**: Framer Motion (v12) & React Router (v7)
- **Icons**: Lucide React

---

## Project Folder Structure

```
src/
├── assets/             # Core visual static assets
├── components/
│   ├── Navbar/         # Floating header navigation & autocomplete search
│   ├── SolarSystem/    # R3F scene binder, lights, and CameraController
│   ├── Planet/         # Procedural sphere mesh, shaders, and html tags
│   ├── Orbit/          # Telemetry circular loop grid lines
│   ├── Stars/          # Deep starfield & drifting dust particles
│   ├── Nebula/         # Custom fBm noise gas cloud shader mesh
│   └── UI/             # HUD Time dials, Sidebar diagnostic tabs
├── pages/
│   ├── Home/           # Immersive landing page with rotating Sun canvas
│   ├── Explorer/       # Main 3D simulation page
│   ├── PlanetDetails/  # Close-up inspection view and mission logs
│   ├── Compare/        # Side-by-side analytical selector board
│   └── Quiz/           # Boarding exam results and ranks
├── data/
│   └── planets.js      # Structured physical data profiles & missions
├── context/
│   └── SimulationContext.jsx # Global states, speed dilations, and dates
├── App.jsx             # Router layout & context wrapping
└── main.jsx            # Starter entry point
```

---

## Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed.

### Installation

1. Clone this workspace:
   ```bash
   git clone <repository-url>
   cd solar-system
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```

### Running Locally

Run the local Vite development server:

```bash
npm run dev
```

Open **[http://localhost:5173](http://localhost:5173)** in your browser to inspect the diagnostic laboratory.

### Production Build

Build and optimize the application files for production:

```bash
npm run build
```

Files will compile into the `dist/` directory. Check details via:

```bash
npm run preview
```
