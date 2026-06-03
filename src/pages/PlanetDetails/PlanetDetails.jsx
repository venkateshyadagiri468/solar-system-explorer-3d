import React, { useMemo, useRef, Suspense } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import * as THREE from "three";
import { planetsData } from "../../data/planets";
import { useSimulation } from "../../context/SimulationContext";
import { Navbar } from "../../components/Navbar/Navbar";
import { ArrowLeft, Landmark, Globe, Shield, Calendar, Compass, Sun, HelpCircle } from "lucide-react";

// --- PROCEDURAL TEXTURE GENERATORS (Deduplicated for isolated detail view) ---
const generatePlanetTexture = (id, colorHex) => {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.Texture();

  ctx.fillStyle = colorHex;
  ctx.fillRect(0, 0, 512, 256);

  const addNoise = (color, density, size) => {
    ctx.fillStyle = color;
    for (let i = 0; i < density; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 256;
      const r = Math.random() * size;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const addBands = (bands) => {
    bands.forEach((band) => {
      const grad = ctx.createLinearGradient(0, band.y, 0, band.y + band.h);
      grad.addColorStop(0, band.c1);
      grad.addColorStop(0.5, band.c2);
      grad.addColorStop(1, band.c1);
      ctx.fillStyle = grad;
      ctx.fillRect(0, band.y, 512, band.h);
    });
  };

  switch (id) {
    case "sun":
      const sunGrad = ctx.createRadialGradient(256, 128, 5, 256, 128, 250);
      sunGrad.addColorStop(0, "#ffffff");
      sunGrad.addColorStop(0.2, "#ffcc00");
      sunGrad.addColorStop(0.6, "#ff6600");
      sunGrad.addColorStop(1.0, "#cc0000");
      ctx.fillStyle = sunGrad;
      ctx.fillRect(0, 0, 512, 256);
      addNoise("#ffffff", 150, 4);
      break;
    case "mercury":
      addNoise("#555566", 200, 8);
      addNoise("#33333b", 100, 14);
      addNoise("#dddddd", 400, 2);
      break;
    case "venus":
      addBands([
        { y: 0, h: 40, c1: "#e3b074", c2: "#f3c892" },
        { y: 40, h: 60, c1: "#dfa460", c2: "#e9be88" },
        { y: 100, h: 50, c1: "#cc9450", c2: "#dfa460" },
        { y: 150, h: 70, c1: "#dfa460", c2: "#eedbb2" },
        { y: 220, h: 36, c1: "#c0803c", c2: "#dfa460" }
      ]);
      addNoise("rgba(255, 255, 255, 0.15)", 300, 10);
      break;
    case "earth":
      ctx.fillStyle = "#1e3a8a";
      ctx.fillRect(0, 0, 512, 256);
      ctx.fillStyle = "#15803d";
      const drawContinent = (cx, cy, radius) => {
        ctx.beginPath();
        for (let angle = 0; angle < Math.PI * 2; angle += 0.1) {
          const r = radius * (0.7 + Math.random() * 0.5);
          ctx.beginPath();
          ctx.arc(cx + Math.cos(angle) * r, cy + Math.sin(angle) * r, r * 0.5, 0, Math.PI * 2);
          ctx.fill();
        }
      };
      drawContinent(120, 100, 45);
      drawContinent(160, 160, 40);
      drawContinent(280, 80, 55);
      drawContinent(290, 140, 45);
      drawContinent(410, 180, 35);
      ctx.fillStyle = "#ca8a04";
      drawContinent(270, 110, 20);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, 512, 20);
      ctx.fillRect(0, 236, 512, 20);
      break;
    case "mars":
      addNoise("#aa3311", 100, 20);
      addNoise("#662208", 80, 35);
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(256, 5, 25, 0, Math.PI); ctx.fill();
      ctx.beginPath(); ctx.arc(256, 251, 15, Math.PI, 0); ctx.fill();
      break;
    case "jupiter":
      addBands([
        { y: 0, h: 30, c1: "#b07d50", c2: "#cca37c" },
        { y: 30, h: 40, c1: "#cca37c", c2: "#ebd2bd" },
        { y: 70, h: 35, c1: "#8c5630", c2: "#b07d50" },
        { y: 105, h: 50, c1: "#cca37c", c2: "#ebd2bd" },
        { y: 155, h: 45, c1: "#8c5630", c2: "#cca37c" },
        { y: 200, h: 56, c1: "#cca37c", c2: "#b07d50" }
      ]);
      addNoise("rgba(255, 255, 255, 0.15)", 200, 8);
      ctx.fillStyle = "#b91c1c";
      ctx.beginPath(); ctx.ellipse(320, 150, 24, 14, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#ebd2bd"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(320, 150, 28, 17, 0, 0, Math.PI * 2); ctx.stroke();
      break;
    case "saturn":
      addBands([
        { y: 0, h: 40, c1: "#e2b86d", c2: "#eedbb2" },
        { y: 40, h: 50, c1: "#cc9c4c", c2: "#e2b86d" },
        { y: 90, h: 70, c1: "#eedbb2", c2: "#ebdcb9" },
        { y: 160, h: 40, c1: "#c08d3c", c2: "#cc9c4c" },
        { y: 200, h: 56, c1: "#eedbb2", c2: "#e2b86d" }
      ]);
      break;
    case "uranus":
      const uranusGrad = ctx.createLinearGradient(0, 0, 0, 256);
      uranusGrad.addColorStop(0, "#a5d8e2");
      uranusGrad.addColorStop(0.5, "#b9e2eb");
      uranusGrad.addColorStop(1, "#8dc4d0");
      ctx.fillStyle = uranusGrad;
      ctx.fillRect(0, 0, 512, 256);
      break;
    case "neptune":
      addBands([
        { y: 0, h: 60, c1: "#2b4c8c", c2: "#3d62ad" },
        { y: 60, h: 50, c1: "#1d3260", c2: "#2b4c8c" },
        { y: 110, h: 80, c1: "#3d62ad", c2: "#4a75c5" },
        { y: 190, h: 66, c1: "#1d3260", c2: "#3d62ad" }
      ]);
      ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
      for (let i = 0; i < 5; i++) {
        ctx.fillRect(50 + i * 90, 80 + i * 20, 60, 4);
      }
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
  canvas.width = 1;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.Texture();
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  if (id === "saturn") {
    grad.addColorStop(0.0, "rgba(234, 219, 178, 0.05)");
    grad.addColorStop(0.1, "rgba(234, 219, 178, 0.85)");
    grad.addColorStop(0.3, "rgba(210, 190, 150, 0.65)");
    grad.addColorStop(0.4, "rgba(80, 60, 40, 0.05)");
    grad.addColorStop(0.5, "rgba(234, 219, 178, 0.8)");
    grad.addColorStop(0.7, "rgba(234, 219, 178, 0.5)");
    grad.addColorStop(0.9, "rgba(160, 140, 100, 0.15)");
    grad.addColorStop(1.0, "rgba(234, 219, 178, 0.0)");
  } else {
    grad.addColorStop(0.0, "rgba(185, 226, 235, 0.0)");
    grad.addColorStop(0.3, "rgba(185, 226, 235, 0.0)");
    grad.addColorStop(0.35, "rgba(185, 226, 235, 0.4)");
    grad.addColorStop(0.4, "rgba(185, 226, 235, 0.05)");
    grad.addColorStop(0.45, "rgba(185, 226, 235, 0.55)");
    grad.addColorStop(0.5, "rgba(185, 226, 235, 0.0)");
    grad.addColorStop(1.0, "rgba(185, 226, 235, 0.0)");
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1, 256);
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
      gl_FragColor = vec4(uColor, intensity * 0.85);
    }
  `
};

// Isolated 3D sphere rotating at center of screen
const DetailPlanetView = ({ planet }) => {
  const planetRef = useRef();
  const cloudsRef = useRef();

  const texture = useMemo(() => generatePlanetTexture(planet.id, planet.color), [planet.id, planet.color]);
  const ringTexture = useMemo(() => (planet.hasRings ? generateRingTexture(planet.id) : null), [planet.hasRings, planet.id]);
  const glowColorObj = useMemo(() => new THREE.Color(planet.glowColor || planet.color), [planet.glowColor, planet.color]);

  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();
    if (planetRef.current) {
      // Rotate on axis
      planetRef.current.rotation.y = elapsed * 0.1;
    }
    if (cloudsRef.current) {
      // Rotate clouds slightly offset
      cloudsRef.current.rotation.y = elapsed * 0.13;
      cloudsRef.current.rotation.x = elapsed * 0.03;
    }
  });

  // Center display scale (larger than explorer scale)
  const displayScale = 3.0;

  return (
    <group ref={planetRef}>
      {/* 3D Sphere */}
      <mesh castShadow receiveShadow>
        <sphereGeometry args={[displayScale, 32, 32]} />
        {planet.id === "sun" ? (
          <meshBasicMaterial map={texture} />
        ) : (
          <meshStandardMaterial map={texture} roughness={0.65} metalness={planet.id === "earth" ? 0.2 : 0.0} />
        )}
      </mesh>

      {/* Earth Cloud Layer */}
      {planet.id === "earth" && (
        <mesh ref={cloudsRef} scale={[1.02, 1.02, 1.02]}>
          <sphereGeometry args={[displayScale, 32, 32]} />
          <meshStandardMaterial
            color="#ffffff"
            transparent
            opacity={0.35}
            depthWrite={false}
            map={useMemo(() => {
              const cloudCanvas = document.createElement("canvas");
              cloudCanvas.width = 512;
              cloudCanvas.height = 256;
              const cloudCtx = cloudCanvas.getContext("2d");
              if (cloudCtx) {
                cloudCtx.fillStyle = "rgba(0,0,0,0)";
                cloudCtx.fillRect(0, 0, 512, 256);
                cloudCtx.fillStyle = "rgba(255,255,255,0.85)";
                for (let i = 0; i < 35; i++) {
                  const x = Math.random() * 512;
                  const y = 35 + Math.random() * 180;
                  const r = 8 + Math.random() * 22;
                  cloudCtx.beginPath();
                  cloudCtx.arc(x, y, r, 0, Math.PI * 2);
                  cloudCtx.fill();
                }
              }
              return new THREE.CanvasTexture(cloudCanvas);
            }, [])}
          />
        </mesh>
      )}

      {/* Saturn / Uranus Ring Mesh */}
      {planet.hasRings && planet.ringInnerRadius && (
        <mesh rotation={planet.id === "uranus" ? [Math.PI / 1.1, 0, 0] : [Math.PI / 2.3, 0, 0]} castShadow receiveShadow>
          <ringGeometry args={[displayScale * planet.ringInnerRadius, displayScale * planet.ringOuterRadius, 64]} />
          <meshStandardMaterial map={ringTexture} side={THREE.DoubleSide} transparent opacity={0.85} />
        </mesh>
      )}

      {/* Atmosphere Glow */}
      {planet.id !== "sun" && (
        <mesh scale={[1.15, 1.15, 1.15]}>
          <sphereGeometry args={[displayScale, 32, 32]} />
          <shaderMaterial
            vertexShader={AtmosphereShader.vertexShader}
            fragmentShader={AtmosphereShader.fragmentShader}
            uniforms={{
              uColor: { value: glowColorObj }
            }}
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

export const PlanetDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { selectPlanetById } = useSimulation();

  const planet = useMemo(() => {
    return planetsData.find((p) => p.id === id);
  }, [id]);

  if (!planet) {
    return (
      <div className="w-screen h-screen flex flex-col justify-center items-center text-white bg-space-black font-orbitron">
        <h2 className="text-2xl text-red-500 font-bold mb-4">CELESTIAL OBJECT NOT LOCATED</h2>
        <Link to="/explorer" className="px-6 py-3 bg-cyber-blue text-space-black font-bold tracking-widest text-xs rounded-full">
          RETURN TO NAV SYSTEM
        </Link>
      </div>
    );
  }

  const handleReturnAndFocus = () => {
    selectPlanetById(planet.id);
    navigate("/explorer");
  };

  return (
    <div className="w-screen min-h-screen bg-space-black text-white flex flex-col relative font-sans overflow-x-hidden">
      <Navbar />

      {/* Top action header */}
      <div className="w-full max-w-7xl mx-auto px-6 pt-24 pb-4 flex justify-between items-center z-20">
        <button
          onClick={handleReturnAndFocus}
          className="flex items-center gap-2 text-xs font-orbitron tracking-widest text-white/60 hover:text-cyber-blue transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          RETURN TO SIMULATION
        </button>
        <span className="text-[10px] font-orbitron text-white/30 tracking-widest uppercase">
          SECTOR SECTOR DIAGNOSTICS: {planet.name}
        </span>
      </div>

      {/* Main split dashboard layout */}
      <div className="flex-1 w-full max-w-7xl mx-auto px-6 pb-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch z-10">
        
        {/* Left Column: 3D Render Canvas (5 cols) */}
        <div className="lg:col-span-5 flex flex-col h-[400px] lg:h-auto min-h-[350px] relative glass-panel rounded-3xl overflow-hidden shadow-glow-blue border-white/5">
          {/* Diagnostic Overlay tags */}
          <div className="absolute top-4 left-4 z-20 font-orbitron text-[9px] text-white/30 tracking-widest flex flex-col gap-1">
            <span>ROTATION VECTORS: ACTIVE</span>
            <span>SPECULAR RESOLUTION: HIGH</span>
          </div>

          <div className="absolute bottom-4 right-4 z-20 text-[9px] font-orbitron tracking-wider text-cyber-blue/80 bg-cyber-blue/5 border border-cyber-blue/20 px-2 py-1 rounded-sm">
            INTERACTIVE INSPECT [CLICK + DRAG]
          </div>

          {/* Isolated Canvas */}
          <div className="w-full h-full flex-1 z-10 cursor-grab active:cursor-grabbing">
            <Canvas camera={{ position: [0, 2, 9], fov: 45 }}>
              <ambientLight intensity={0.35} />
              <pointLight position={[10, 10, 10]} intensity={80} color="#ffffff" castShadow />
              <Stars radius={100} depth={50} count={1000} factor={4} saturation={0.5} fade />
              <Suspense fallback={null}>
                <DetailPlanetView planet={planet} />
              </Suspense>
              <OrbitControls enableZoom={true} minDistance={5} maxDistance={20} enablePan={false} />
            </Canvas>
          </div>
        </div>

        {/* Right Column: In-depth metrics diagnostics and history (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          
          {/* 1. Header Card */}
          <div className="glass-panel rounded-3xl p-6 relative border-white/5">
            <span className="text-[10px] font-orbitron tracking-widest text-cyber-blue text-glow-blue font-bold">
              CELESTIAL PROFILE
            </span>
            <h1 className="text-4xl lg:text-5xl font-orbitron font-black text-white mt-1 leading-tight">
              {planet.name.toUpperCase()}
            </h1>
            <p className="text-sm text-white/50 italic mt-0.5">{planet.tagline}</p>
            <p className="text-sm text-white/70 leading-relaxed font-light mt-4">
              {planet.description}
            </p>
          </div>

          {/* 2. Key physical vectors */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {[
              { label: "DIAMETER", val: planet.diameter, icon: Shield, col: "text-cyber-blue" },
              { label: "DISTANCE TO SUN", val: planet.distanceFromSun, icon: Globe, col: "text-solar-gold" },
              { label: "GRAV INDEX", val: planet.gravity, icon: Landmark, col: "text-nebula-purple" },
              { label: "TEMPERATURE", val: planet.temperature, icon: Sun, col: "text-plasma-pink" },
              { label: "ORBIT PERIOD", val: planet.orbitalPeriod, icon: Calendar, col: "text-white" },
              { label: "AXIAL ROTATION", val: planet.rotationalPeriod, icon: Compass, col: "text-white" }
            ].map((stat, i) => (
              <div key={i} className="glass-panel rounded-2xl p-4 flex gap-3 items-center border-white/5">
                <div className={`p-2.5 bg-white/5 border border-white/5 rounded-xl ${stat.col}`}>
                  <stat.icon className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[9px] font-orbitron text-white/30 tracking-widest">{stat.label}</span>
                  <span className="text-xs font-orbitron font-bold text-white mt-0.5 break-words">{stat.val}</span>
                </div>
              </div>
            ))}
          </div>

          {/* 3. Detailed splits: Atmosphere and facts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            
            {/* Atmospherics */}
            <div className="glass-panel rounded-3xl p-6 border-white/5 flex flex-col justify-between">
              <div>
                <h3 className="text-[10px] font-orbitron tracking-widest text-cyber-blue font-bold mb-4">
                  ATMOSPHERIC VECTOR ANALYSIS
                </h3>
                <div className="space-y-3">
                  {planet.atmosphereComposition ? (
                    planet.atmosphereComposition.map((gas, index) => (
                      <div key={index} className="space-y-1">
                        <div className="flex justify-between text-[10px] font-orbitron text-white/80">
                          <span>{gas.name}</span>
                          <span>{gas.percentage}%</span>
                        </div>
                        <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                          <div className="h-full bg-cyber-blue rounded-full" style={{ width: `${gas.percentage}%` }} />
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-white/40 text-xs font-orbitron py-6">
                      NO MEASURED COMPOSITION VECTOR DATA (TRACE / VACUUM)
                    </div>
                  )}
                </div>
              </div>
              <div className="text-[9px] font-orbitron text-white/30 leading-relaxed border-t border-white/5 pt-4 mt-4">
                ATMOSPHERE COMPOSITION REPORT BY NASA DIAGNOSTICS SYSTEMS.
              </div>
            </div>

            {/* Moons and trivia list */}
            <div className="glass-panel rounded-3xl p-6 border-white/5 flex flex-col justify-between">
              <div>
                <h3 className="text-[10px] font-orbitron tracking-widest text-cyber-blue font-bold mb-4">
                  MOON SYSTEMS & TRIVIA
                </h3>
                <div className="space-y-2 max-h-[160px] overflow-y-auto pr-2 hide-scrollbar">
                  <div className="text-[11px] font-orbitron text-white/40 tracking-wider">
                    TOTAL MEASURED MOONS: {planet.moons}
                  </div>
                  {planet.moonsList.length > 0 ? (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {planet.moonsList.map((moon, index) => (
                        <span
                          key={index}
                          className="px-2.5 py-1 bg-white/5 border border-white/5 text-white/70 font-orbitron text-[10px] rounded-md"
                        >
                          {moon.toUpperCase()}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <div className="text-white/40 text-xs font-orbitron py-4 leading-normal">
                      THIS PLANET DOES NOT ANCHOR NATURAL SATELLITE ORBITERS.
                    </div>
                  )}
                </div>
              </div>
              <div className="text-[9px] font-orbitron text-white/30 leading-relaxed border-t border-white/5 pt-4 mt-4">
                SATELLITE SCANS CONFIRMED VIA DEEP SPACE GRID RADAR.
              </div>
            </div>

          </div>

          {/* 4. Timeline of notable missions */}
          <div className="glass-panel rounded-3xl p-6 border-white/5">
            <h3 className="text-[10px] font-orbitron tracking-widest text-cyber-blue font-bold mb-5">
              HISTORICAL TELEMETRY LOGS (NOTABLE SPACE MISSIONS)
            </h3>
            
            <div className="space-y-4">
              {planet.missions.length > 0 ? (
                planet.missions.map((mission, idx) => (
                  <div key={idx} className="flex gap-4 items-start relative pb-4 last:pb-0">
                    {/* Bullet marker */}
                    <div className="relative z-10 flex items-center justify-center p-1.5 bg-cyber-blue/15 border border-cyber-blue/30 text-cyber-blue rounded-md font-orbitron text-[9px] font-bold mt-0.5">
                      {mission.year}
                    </div>
                    {/* Mission data */}
                    <div className="flex-1 space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-orbitron font-bold text-white tracking-widest">
                          {mission.name.toUpperCase()}
                        </span>
                        <span className="text-[9px] font-orbitron text-white/40 tracking-wider">
                          AGENCY: {mission.agency}
                        </span>
                      </div>
                      <p className="text-xs text-white/60 font-light leading-relaxed">
                        {mission.objective}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-6 text-white/30 font-orbitron text-xs">
                  NO DIRECT HISTORICAL SURFACE EXPLORATION LOGS IN DATA-BANKS.
                </div>
              )}
            </div>
          </div>

          {/* 5. Fun Facts list */}
          <div className="glass-panel rounded-3xl p-6 border-white/5">
            <h3 className="text-[10px] font-orbitron tracking-widest text-cyber-blue font-bold mb-4">
              ADDITIONAL TELEMETRY FACTS
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {planet.funFacts.slice(0, 2).map((fact, index) => (
                <div key={index} className="p-4 bg-white/5 border border-white/5 rounded-2xl flex gap-3 text-xs leading-relaxed text-white/80 font-light">
                  <span className="font-orbitron font-bold text-cyber-blue text-glow-blue">F{index+1}</span>
                  <p>{fact}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default PlanetDetails;
