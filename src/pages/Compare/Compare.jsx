import React, { useState, useMemo, useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import * as THREE from "three";
import { planetsData } from "../../data/planets";
import { Navbar } from "../../components/Navbar/Navbar";
import { Scale, Compass, BarChart2, Globe, Wind, Shield, Landmark } from "lucide-react";

// --- PROCEDURAL TEXTURE GENERATORS (Deduplicated for isolated compare view) ---
const generatePlanetTexture = (id, colorHex) => {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.Texture();

  ctx.fillStyle = colorHex;
  ctx.fillRect(0, 0, 256, 128);

  const addNoise = (color, density, size) => {
    ctx.fillStyle = color;
    for (let i = 0; i < density; i++) {
      const x = Math.random() * 256;
      const y = Math.random() * 128;
      const r = Math.random() * size;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
  };

  const addBands = (bands) => {
    bands.forEach((band) => {
      const grad = ctx.createLinearGradient(0, band.y, 0, band.y + band.h);
      grad.addColorStop(0, band.c1);
      grad.addColorStop(0.5, band.c2);
      grad.addColorStop(1, band.c1);
      ctx.fillStyle = grad;
      ctx.fillRect(0, band.y, 256, band.h);
    });
  };

  switch (id) {
    case "sun":
      const sunGrad = ctx.createRadialGradient(128, 64, 5, 128, 64, 120);
      sunGrad.addColorStop(0, "#ffffff");
      sunGrad.addColorStop(0.3, "#ffcc00");
      sunGrad.addColorStop(0.7, "#ff6600");
      sunGrad.addColorStop(1.0, "#cc0000");
      ctx.fillStyle = sunGrad; ctx.fillRect(0, 0, 256, 128);
      addNoise("#ffffff", 60, 3);
      break;
    case "mercury":
      addNoise("#555566", 100, 4);
      addNoise("#33333b", 60, 7);
      break;
    case "venus":
      addBands([
        { y: 0, h: 20, c1: "#e3b074", c2: "#f3c892" },
        { y: 20, h: 30, c1: "#dfa460", c2: "#e9be88" },
        { y: 50, h: 25, c1: "#cc9450", c2: "#dfa460" },
        { y: 75, h: 35, c1: "#dfa460", c2: "#eedbb2" },
        { y: 110, h: 18, c1: "#c0803c", c2: "#dfa460" }
      ]);
      break;
    case "earth":
      ctx.fillStyle = "#1e3a8a"; ctx.fillRect(0, 0, 256, 128);
      ctx.fillStyle = "#15803d";
      const drawContinent = (cx, cy, radius) => {
        ctx.beginPath();
        for (let angle = 0; angle < Math.PI * 2; angle += 0.2) {
          const r = radius * (0.6 + Math.random() * 0.4);
          ctx.beginPath(); ctx.arc(cx + Math.cos(angle) * r, cy + Math.sin(angle) * r, r * 0.5, 0, Math.PI * 2); ctx.fill();
        }
      };
      drawContinent(60, 50, 22); drawContinent(80, 80, 20); drawContinent(140, 40, 27); drawContinent(145, 70, 22);
      ctx.fillStyle = "#ca8a04"; drawContinent(135, 55, 10);
      ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, 256, 10); ctx.fillRect(0, 118, 256, 10);
      break;
    case "mars":
      addNoise("#aa3311", 50, 10); addNoise("#662208", 40, 17);
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(128, 2, 12, 0, Math.PI); ctx.fill();
      ctx.beginPath(); ctx.arc(128, 126, 8, Math.PI, 0); ctx.fill();
      break;
    case "jupiter":
      addBands([
        { y: 0, h: 15, c1: "#b07d50", c2: "#cca37c" },
        { y: 15, h: 20, c1: "#cca37c", c2: "#ebd2bd" },
        { y: 35, h: 17, c1: "#8c5630", c2: "#b07d50" },
        { y: 52, h: 25, c1: "#cca37c", c2: "#ebd2bd" },
        { y: 77, h: 22, c1: "#8c5630", c2: "#cca37c" },
        { y: 99, h: 29, c1: "#cca37c", c2: "#b07d50" }
      ]);
      ctx.fillStyle = "#b91c1c"; ctx.beginPath(); ctx.ellipse(160, 75, 12, 7, 0, 0, Math.PI * 2); ctx.fill();
      break;
    case "saturn":
      addBands([
        { y: 0, h: 20, c1: "#e2b86d", c2: "#eedbb2" },
        { y: 20, h: 25, c1: "#cc9c4c", c2: "#e2b86d" },
        { y: 45, h: 35, c1: "#eedbb2", c2: "#ebdcb9" },
        { y: 80, h: 20, c1: "#c08d3c", c2: "#cc9c4c" },
        { y: 100, h: 28, c1: "#eedbb2", c2: "#e2b86d" }
      ]);
      break;
    case "uranus":
      const uranusGrad = ctx.createLinearGradient(0, 0, 0, 128);
      uranusGrad.addColorStop(0, "#a5d8e2"); uranusGrad.addColorStop(0.5, "#b9e2eb"); uranusGrad.addColorStop(1, "#8dc4d0");
      ctx.fillStyle = uranusGrad; ctx.fillRect(0, 0, 256, 128);
      break;
    case "neptune":
      addBands([
        { y: 0, h: 30, c1: "#2b4c8c", c2: "#3d62ad" },
        { y: 30, h: 25, c1: "#1d3260", c2: "#2b4c8c" },
        { y: 55, h: 40, c1: "#3d62ad", c2: "#4a75c5" },
        { y: 95, h: 33, c1: "#1d3260", c2: "#3d62ad" }
      ]);
      break;
    default:
      break;
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
};

const generateRingTexture = (id) => {
  const canvas = document.createElement("canvas");
  canvas.width = 1; canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.Texture();
  const grad = ctx.createLinearGradient(0, 0, 0, 128);
  if (id === "saturn") {
    grad.addColorStop(0.0, "rgba(234, 219, 178, 0.05)");
    grad.addColorStop(0.1, "rgba(234, 219, 178, 0.85)");
    grad.addColorStop(0.3, "rgba(210, 190, 150, 0.65)");
    grad.addColorStop(0.4, "rgba(80, 60, 40, 0.05)");
    grad.addColorStop(0.5, "rgba(234, 219, 178, 0.8)");
    grad.addColorStop(0.7, "rgba(234, 219, 178, 0.5)");
    grad.addColorStop(1.0, "rgba(234, 219, 178, 0.0)");
  } else {
    grad.addColorStop(0.0, "rgba(185, 226, 235, 0.0)");
    grad.addColorStop(0.35, "rgba(185, 226, 235, 0.45)");
    grad.addColorStop(0.45, "rgba(185, 226, 235, 0.55)");
    grad.addColorStop(1.0, "rgba(185, 226, 235, 0.0)");
  }
  ctx.fillStyle = grad; ctx.fillRect(0, 0, 1, 128);
  return new THREE.CanvasTexture(canvas);
};

const AtmosphereShader = {
  vertexShader: `
    varying vec3 vNormal;
    varying vec3 vViewPosition;
    void main() {
      vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
      vNormal = normalize(normalMatrix * normal);
      vViewPosition = -mvPosition.xyz;
      gl_Position = projectionMatrix * mvPosition;
    }
  `,
  fragmentShader: `
    uniform vec3 uColor;
    varying vec3 vNormal;
    varying vec3 vViewPosition;
    void main() {
      vec3 normal = normalize(vNormal);
      vec3 viewDir = normalize(vViewPosition);
      float intensity = pow(0.55 - dot(normal, viewDir), 2.5);
      gl_FragColor = vec4(uColor, intensity * 0.8);
    }
  `
};

// Rendered inside the small comparison canvas containers
const ComparePlanetView = ({ planet }) => {
  const meshRef = useRef();

  const texture = useMemo(() => generatePlanetTexture(planet.id, planet.color), [planet.id, planet.color]);
  const ringTexture = useMemo(() => (planet.hasRings ? generateRingTexture(planet.id) : null), [planet.hasRings, planet.id]);
  const glowColorObj = useMemo(() => new THREE.Color(planet.glowColor || planet.color), [planet.glowColor, planet.color]);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.15;
    }
  });

  const compareScale = 2.0;

  return (
    <group ref={meshRef}>
      <mesh castShadow receiveShadow>
        <sphereGeometry args={[compareScale, 32, 32]} />
        {planet.id === "sun" ? (
          <meshBasicMaterial map={texture} />
        ) : (
          <meshStandardMaterial map={texture} roughness={0.65} />
        )}
      </mesh>

      {planet.hasRings && planet.ringInnerRadius && (
        <mesh rotation={planet.id === "uranus" ? [Math.PI / 1.15, 0, 0] : [Math.PI / 2.3, 0, 0]}>
          <ringGeometry args={[compareScale * planet.ringInnerRadius, compareScale * planet.ringOuterRadius, 64]} />
          <meshStandardMaterial map={ringTexture} side={THREE.DoubleSide} transparent opacity={0.8} />
        </mesh>
      )}

      {planet.id !== "sun" && (
        <mesh scale={[1.15, 1.15, 1.15]}>
          <sphereGeometry args={[compareScale, 32, 32]} />
          <shaderMaterial
            vertexShader={AtmosphereShader.vertexShader}
            fragmentShader={AtmosphereShader.fragmentShader}
            uniforms={{ uColor: { value: glowColorObj } }}
            blending={THREE.AdditiveBlending}
            side={THREE.BackSide}
            transparent
            depthWrite={false}
          />
        </mesh>
      )}
    </group>
  );
};

export const Compare = () => {
  const [planetAId, setPlanetAId] = useState("earth");
  const [planetBId, setPlanetBId] = useState("mars");

  const planetA = useMemo(() => planetsData.find((p) => p.id === planetAId), [planetAId]);
  const planetB = useMemo(() => planetsData.find((p) => p.id === planetBId), [planetBId]);

  // --- STAT PARSING AND COMPARISON MATH ---
  const parseNum = (str, type) => {
    if (!str) return 0;
    // strip commas, letters
    let cleaned = str.replace(/,/g, "");
    
    if (type === "gravity") {
      // e.g. "9.81 m/s² (1.00g)" -> extract float before m/s
      const match = cleaned.match(/([\d\.]+)\s*m\/s/);
      return match ? parseFloat(match[1]) : 9.8;
    }
    if (type === "diameter") {
      // e.g. "12742 km" -> 12742
      const match = cleaned.match(/(\d+)/);
      return match ? parseInt(match[1], 10) : 12000;
    }
    if (type === "moons") {
      return parseInt(cleaned, 10) || 0;
    }
    if (type === "temp") {
      // extract digits (can be negative)
      const match = cleaned.match(/(-?\d+)/);
      return match ? parseInt(match[1], 10) : 0;
    }
    return 0;
  };

  const comparisonStats = useMemo(() => {
    const valADia = parseNum(planetA.diameter, "diameter");
    const valBDia = parseNum(planetB.diameter, "diameter");
    const maxDia = Math.max(valADia, valBDia);

    const valAGrav = parseNum(planetA.gravity, "gravity");
    const valBGrav = parseNum(planetB.gravity, "gravity");
    const maxGrav = Math.max(valAGrav, valBGrav);

    const valAMoons = parseNum(planetA.moons, "moons");
    const valBMoons = parseNum(planetB.moons, "moons");
    const maxMoons = Math.max(valAMoons, valBMoons, 1);

    const valATemp = parseNum(planetA.temperature, "temp");
    const valBTemp = parseNum(planetB.temperature, "temp");
    const minTemp = -250;
    const maxTemp = 500;
    // Normalized to 0-100 scale for comparison
    const normATemp = ((valATemp - minTemp) / (maxTemp - minTemp)) * 100;
    const normBTemp = ((valBTemp - minTemp) / (maxTemp - minTemp)) * 100;

    return {
      diameter: {
        ratioA: (valADia / maxDia) * 100,
        ratioB: (valBDia / maxDia) * 100,
        rawA: planetA.diameter,
        rawB: planetB.diameter
      },
      gravity: {
        ratioA: (valAGrav / maxGrav) * 100,
        ratioB: (valBGrav / maxGrav) * 100,
        rawA: planetA.gravity,
        rawB: planetB.gravity
      },
      moons: {
        ratioA: (valAMoons / maxMoons) * 100,
        ratioB: (valBMoons / maxMoons) * 100,
        rawA: planetA.moons,
        rawB: planetB.moons
      },
      temperature: {
        ratioA: Math.max(5, normATemp),
        ratioB: Math.max(5, normBTemp),
        rawA: planetA.temperature,
        rawB: planetB.temperature
      }
    };
  }, [planetA, planetB]);

  return (
    <div className="w-screen min-h-screen bg-space-black text-white flex flex-col relative font-sans overflow-x-hidden pb-12">
      <Navbar />

      {/* Title Header */}
      <div className="w-full max-w-7xl mx-auto px-6 pt-24 pb-2 text-center lg:text-left z-20">
        <span className="text-[10px] font-orbitron tracking-widest text-cyber-blue text-glow-blue font-bold">
          ANALYTICS LAB
        </span>
        <h1 className="text-3xl lg:text-4xl font-orbitron font-extrabold text-white mt-1">
          PLANETARY COMPARATIVE MODULE
        </h1>
        <p className="text-xs text-white/50 font-light mt-0.5">
          Contrast diagnostics, orbital scales, and physical ratios side by side in real time.
        </p>
      </div>

      {/* Main dashboard grid */}
      <div className="flex-1 w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch z-10 mt-4">
        
        {/* Left Planet A Selector (3 cols) */}
        <div className="lg:col-span-3 flex flex-col h-[350px] lg:h-auto min-h-[300px] glass-panel rounded-3xl overflow-hidden relative border-white/5">
          <div className="p-4 bg-white/5 border-b border-white/5 flex flex-col gap-2 z-20">
            <span className="text-[9px] font-orbitron text-white/30 tracking-widest">BODY A</span>
            <select
              value={planetAId}
              onChange={(e) => setPlanetAId(e.target.value)}
              className="bg-space-black/80 border border-white/10 text-white font-orbitron text-xs tracking-wider rounded-lg p-2 outline-none focus:border-cyber-blue/50"
            >
              {planetsData.map((p) => (
                <option key={p.id} value={p.id} disabled={p.id === planetBId}>
                  {p.name.toUpperCase()}
                </option>
              ))}
            </select>
          </div>
          
          <div className="flex-1 z-10 relative">
            <Canvas camera={{ position: [0, 1.5, 6], fov: 45 }}>
              <ambientLight intensity={0.4} />
              <pointLight position={[5, 5, 5]} intensity={40} color="#ffffff" />
              <Suspense fallback={null}>
                <ComparePlanetView planet={planetA} />
              </Suspense>
              <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1.0} />
            </Canvas>
          </div>
        </div>

        {/* Central Comparative Metrics (6 cols) */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          
          {/* Comparative Graphs */}
          <div className="glass-panel rounded-3xl p-6 border-white/5 space-y-6">
            <div className="flex items-center gap-2 pb-3 border-b border-white/5">
              <Scale className="w-4 h-4 text-cyber-blue text-glow-blue" />
              <span className="text-[10px] font-orbitron font-bold tracking-widest text-white">
                RATIO ANALYSIS PLOTS
              </span>
            </div>

            {/* Metrics Loop */}
            {[
              { label: "DIAMETER / SIZE", key: "diameter", icon: Shield },
              { label: "GRAVITATIONAL ENERGY", key: "gravity", icon: Landmark },
              { label: "NATURAL SATELLITES (MOONS)", key: "moons", icon: Globe },
              { label: "TEMPERATURE SPREAD", key: "temperature", icon: BarChart2 }
            ].map((metric, i) => {
              const data = comparisonStats[metric.key];
              return (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between items-center text-[10px] font-orbitron tracking-wider">
                    <span className="text-white/40">{metric.label}</span>
                    <div className="flex gap-4">
                      <span className="text-cyber-blue">{data.rawA}</span>
                      <span className="text-white/20">VS</span>
                      <span className="text-solar-gold">{data.rawB}</span>
                    </div>
                  </div>
                  {/* Compare dual slider bars */}
                  <div className="grid grid-cols-2 gap-4">
                    {/* Planet A bar (Blue, aligns right) */}
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden flex justify-end">
                      <div
                        className="h-full bg-cyber-blue rounded-full shadow-glow-blue transition-all duration-500 ease-out"
                        style={{ width: `${data.ratioA}%` }}
                      />
                    </div>
                    {/* Planet B bar (Gold, aligns left) */}
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-solar-gold rounded-full shadow-glow-gold transition-all duration-500 ease-out"
                        style={{ width: `${data.ratioB}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Detailed side-by-side specs checklist table */}
          <div className="glass-panel rounded-3xl p-6 border-white/5 overflow-hidden">
            <h3 className="text-[10px] font-orbitron tracking-widest text-cyber-blue font-bold mb-4">
              DIAGNOSTICS MATRIX READOUT
            </h3>
            
            <div className="overflow-x-auto hide-scrollbar">
              <table className="w-full text-left text-xs font-orbitron tracking-wider">
                <thead>
                  <tr className="border-b border-white/5 text-[9px] text-white/40">
                    <th className="py-2">TELEMETRY FIELD</th>
                    <th className="py-2 text-cyber-blue">{planetA.name.toUpperCase()}</th>
                    <th className="py-2 text-solar-gold">{planetB.name.toUpperCase()}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/80">
                  <tr>
                    <td className="py-3 font-semibold text-white/50">TAGLINE</td>
                    <td className="py-3 text-cyber-blue font-light italic">{planetA.tagline}</td>
                    <td className="py-3 text-solar-gold font-light italic">{planetB.tagline}</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-semibold text-white/50">DISTANCE</td>
                    <td className="py-3">{planetA.distanceFromSun}</td>
                    <td className="py-3">{planetB.distanceFromSun}</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-semibold text-white/50">ATMOSPHERE</td>
                    <td className="py-3 text-white/60 truncate max-w-[140px]" title={planetA.atmosphere}>{planetA.atmosphere}</td>
                    <td className="py-3 text-white/60 truncate max-w-[140px]" title={planetB.atmosphere}>{planetB.atmosphere}</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-semibold text-white/50">ORBIT PERIOD</td>
                    <td className="py-3">{planetA.orbitalPeriod}</td>
                    <td className="py-3">{planetB.orbitalPeriod}</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-semibold text-white/50">ROTATION PERIOD</td>
                    <td className="py-3">{planetA.rotationalPeriod}</td>
                    <td className="py-3">{planetB.rotationalPeriod}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* Right Planet B Selector (3 cols) */}
        <div className="lg:col-span-3 flex flex-col h-[350px] lg:h-auto min-h-[300px] glass-panel rounded-3xl overflow-hidden relative border-white/5">
          <div className="p-4 bg-white/5 border-b border-white/5 flex flex-col gap-2 z-20">
            <span className="text-[9px] font-orbitron text-white/30 tracking-widest">BODY B</span>
            <select
              value={planetBId}
              onChange={(e) => setPlanetBId(e.target.value)}
              className="bg-space-black/80 border border-white/10 text-white font-orbitron text-xs tracking-wider rounded-lg p-2 outline-none focus:border-cyber-blue/50"
            >
              {planetsData.map((p) => (
                <option key={p.id} value={p.id} disabled={p.id === planetAId}>
                  {p.name.toUpperCase()}
                </option>
              ))}
            </select>
          </div>

          <div className="flex-1 z-10 relative">
            <Canvas camera={{ position: [0, 1.5, 6], fov: 45 }}>
              <ambientLight intensity={0.4} />
              <pointLight position={[5, 5, 5]} intensity={40} color="#ffffff" />
              <Suspense fallback={null}>
                <ComparePlanetView planet={planetB} />
              </Suspense>
              <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={-1.0} />
            </Canvas>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Compare;
