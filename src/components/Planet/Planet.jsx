import React, { useRef, useMemo, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { useSimulation } from "../../context/SimulationContext";
import { Orbit } from "../Orbit/Orbit";

// --- PROCEDURAL TEXTURE GENERATORS ---
const generatePlanetTexture = (id, colorHex) => {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.Texture();

  // Base paint
  ctx.fillStyle = colorHex;
  ctx.fillRect(0, 0, 512, 256);

  // Helper for adding noise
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

  // Helper for banding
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
      // Burning plasma look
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
      // Cratered grey rock
      addNoise("#555566", 200, 8);
      addNoise("#33333b", 100, 14);
      addNoise("#dddddd", 400, 2); // micro-craters
      break;

    case "venus":
      // Sulfuric clouds banding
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
      // Continents (green/brown) and oceans (blue)
      ctx.fillStyle = "#1e3a8a"; // Deep blue ocean
      ctx.fillRect(0, 0, 512, 256);
      
      // Draw procedural continents
      ctx.fillStyle = "#15803d"; // Green lands
      const drawContinent = (cx, cy, radius, complexity) => {
        ctx.beginPath();
        for (let angle = 0; angle < Math.PI * 2; angle += 0.1) {
          const r = radius * (0.7 + Math.random() * 0.5);
          const x = cx + Math.cos(angle) * r;
          const y = cy + Math.sin(angle) * r;
          if (angle === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fill();
      };
      
      drawContinent(120, 100, 65); // North America
      drawContinent(160, 170, 50); // South America
      drawContinent(280, 80, 75);  // Eurasia
      drawContinent(290, 150, 60); // Africa
      drawContinent(410, 180, 45); // Australia
      
      // Add desert sand blends
      ctx.fillStyle = "#ca8a04"; 
      drawContinent(280, 110, 30); // Sahara
      drawContinent(350, 100, 20); // Middle East

      // Polar ice caps
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, 512, 20); // North pole
      ctx.fillRect(0, 236, 512, 20); // South pole
      break;

    case "mars":
      // Rust red desert with dark continents and polar caps
      addNoise("#aa3311", 100, 20);
      addNoise("#662208", 80, 35); // dark iron beds
      
      // Polar caps
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(256, 5, 25, 0, Math.PI);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(256, 251, 15, Math.PI, 0);
      ctx.fill();
      break;

    case "jupiter":
      // Gas bands & Great Red Spot
      addBands([
        { y: 0, h: 30, c1: "#b07d50", c2: "#cca37c" },
        { y: 30, h: 40, c1: "#cca37c", c2: "#ebd2bd" },
        { y: 70, h: 35, c1: "#8c5630", c2: "#b07d50" },
        { y: 105, h: 50, c1: "#cca37c", c2: "#ebd2bd" },
        { y: 155, h: 45, c1: "#8c5630", c2: "#cca37c" },
        { y: 200, h: 56, c1: "#cca37c", c2: "#b07d50" }
      ]);
      addNoise("rgba(255, 255, 255, 0.15)", 200, 8);

      // Great Red Spot (at y = 140, x = 320)
      ctx.fillStyle = "#b91c1c";
      ctx.beginPath();
      ctx.ellipse(320, 150, 24, 14, 0, 0, Math.PI * 2);
      ctx.fill();
      // Swirl border
      ctx.strokeStyle = "#ebd2bd";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(320, 150, 28, 17, 0, 0, Math.PI * 2);
      ctx.stroke();
      break;

    case "saturn":
      // Smooth golden bands
      addBands([
        { y: 0, h: 40, c1: "#e2b86d", c2: "#eedbb2" },
        { y: 40, h: 50, c1: "#cc9c4c", c2: "#e2b86d" },
        { y: 90, h: 70, c1: "#eedbb2", c2: "#ebdcb9" },
        { y: 160, h: 40, c1: "#c08d3c", c2: "#cc9c4c" },
        { y: 200, h: 56, c1: "#eedbb2", c2: "#e2b86d" }
      ]);
      break;

    case "uranus":
      // Smooth icy light-cyan
      const uranusGrad = ctx.createLinearGradient(0, 0, 0, 256);
      uranusGrad.addColorStop(0, "#a5d8e2");
      uranusGrad.addColorStop(0.5, "#b9e2eb");
      uranusGrad.addColorStop(1, "#8dc4d0");
      ctx.fillStyle = uranusGrad;
      ctx.fillRect(0, 0, 512, 256);
      break;

    case "neptune":
      // Deep cobalt bands and white clouds
      addBands([
        { y: 0, h: 60, c1: "#2b4c8c", c2: "#3d62ad" },
        { y: 60, h: 50, c1: "#1d3260", c2: "#2b4c8c" },
        { y: 110, h: 80, c1: "#3d62ad", c2: "#4a75c5" },
        { y: 190, h: 66, c1: "#1d3260", c2: "#3d62ad" }
      ]);
      // Wispy methane clouds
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

// Generates ring transparency and color bands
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
    grad.addColorStop(0.4, "rgba(80, 60, 40, 0.05)"); // Cassini Division
    grad.addColorStop(0.5, "rgba(234, 219, 178, 0.8)");
    grad.addColorStop(0.7, "rgba(234, 219, 178, 0.5)");
    grad.addColorStop(0.9, "rgba(160, 140, 100, 0.15)");
    grad.addColorStop(1.0, "rgba(234, 219, 178, 0.0)");
  } else {
    // Uranus thin vertical rings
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

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
};

// Atmospheric Fresnel glow shader definition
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
      // Fresnel effect equation
      float intensity = pow(0.55 - dot(normal, viewDir), 2.5);
      gl_FragColor = vec4(uColor, intensity * 0.85);
    }
  `
};

// --- MAIN PLANET COMPONENT ---
export const Planet = ({ planet }) => {
  const {
    selectedPlanet,
    setSelectedPlanet,
    hoveredPlanet,
    setHoveredPlanet,
    simulationSpeed,
    isPaused,
    showLabels,
    currentDate
  } = useSimulation();

  const planetRef = useRef();
  const cloudsRef = useRef();
  const ringRef = useRef();
  
  const [localHover, setLocalHover] = useState(false);

  const isSelected = selectedPlanet?.id === planet.id;
  const isHovered = hoveredPlanet === planet.id;

  // Track the current angle of the planet along its orbit
  const orbitAngle = useRef(Math.random() * Math.PI * 2);

  // Generate textures cache
  const texture = useMemo(() => generatePlanetTexture(planet.id, planet.color), [planet.id, planet.color]);
  const ringTexture = useMemo(() => (planet.hasRings ? generateRingTexture(planet.id) : null), [planet.hasRings, planet.id]);

  // Generate orbital line details
  const orbitRadiusVal = planet.orbitRadius || 0;
  const orbitSpeedVal = planet.orbitSpeed || 0;
  const rotationSpeedVal = planet.rotationSpeed || 0.01;

  useFrame((state, delta) => {
    let x = 0;
    let z = 0;

    if (orbitRadiusVal > 0) {
      // Derive the orbital angle directly from the global currentDate (divided to adjust orbit speeds to eye-pleasing rates)
      const timeSec = currentDate.getTime() / 15000;
      const angle = timeSec * orbitSpeedVal + (planet.id.charCodeAt(0) * 3);
      x = Math.cos(angle) * orbitRadiusVal;
      z = Math.sin(angle) * orbitRadiusVal;
    }

    if (planetRef.current) {
      planetRef.current.position.set(x, 0, z);

      // Rotational angle is also derived from the master clock
      const timeSecRot = currentDate.getTime() / 2000;
      planetRef.current.rotation.y = timeSecRot * rotationSpeedVal;
    }

    // Spin Earth cloud layer separately
    if (cloudsRef.current) {
      const timeSecCloud = currentDate.getTime() / 1500;
      cloudsRef.current.rotation.y = timeSecCloud * 0.05;
      cloudsRef.current.rotation.x = timeSecCloud * 0.01;
    }
  });

  const handlePointerOver = (e) => {
    e.stopPropagation();
    setLocalHover(true);
    setHoveredPlanet(planet.id);
  };

  const handlePointerOut = () => {
    setLocalHover(false);
    if (hoveredPlanet === planet.id) {
      setHoveredPlanet(null);
    }
  };

  const handleClick = (e) => {
    e.stopPropagation();
    setSelectedPlanet(planet);
  };

  // Atmosphere glow color matching
  const glowColorObj = useMemo(() => new THREE.Color(planet.glowColor || planet.color), [planet.glowColor, planet.color]);

  return (
    <group>
      {/* 1. Orbit Path Grid */}
      {orbitRadiusVal > 0 && (
        <Orbit
          radius={orbitRadiusVal}
          color={planet.color}
          isHovered={isHovered}
          isSelected={isSelected}
        />
      )}

      {/* 2. Interactive Planet Group */}
      <group
        ref={planetRef}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      >
        {/* Planet Core Sphere */}
        <mesh castShadow receiveShadow>
          <sphereGeometry args={[planet.size, 32, 32]} />
          {planet.id === "sun" ? (
            // The Sun emits its own glow
            <meshBasicMaterial map={texture} />
          ) : (
            // Shaded planet material
            <meshStandardMaterial
              map={texture}
              roughness={0.7}
              metalness={planet.id === "earth" ? 0.15 : 0.0}
            />
          )}
        </mesh>

        {/* Dynamic Cloud Shell for Earth */}
        {planet.id === "earth" && (
          <mesh ref={cloudsRef} scale={[1.02, 1.02, 1.02]}>
            <sphereGeometry args={[planet.size, 32, 32]} />
            <meshStandardMaterial
              color="#ffffff"
              transparent
              opacity={0.35}
              depthWrite={false}
              blending={THREE.NormalBlending}
              // Generate procedural clouds on canvas texture
              map={useMemo(() => {
                const cloudCanvas = document.createElement("canvas");
                cloudCanvas.width = 512;
                cloudCanvas.height = 256;
                const cloudCtx = cloudCanvas.getContext("2d");
                if (cloudCtx) {
                  cloudCtx.fillStyle = "rgba(0,0,0,0)";
                  cloudCtx.fillRect(0, 0, 512, 256);
                  cloudCtx.fillStyle = "rgba(255,255,255,0.85)";
                  
                  // Procedural fluffy cloud shapes
                  for (let i = 0; i < 40; i++) {
                    const x = Math.random() * 512;
                    const y = 40 + Math.random() * 170;
                    const r = 10 + Math.random() * 25;
                    cloudCtx.beginPath();
                    cloudCtx.arc(x, y, r, 0, Math.PI * 2);
                    cloudCtx.arc(x + 10, y + 5, r * 0.8, 0, Math.PI * 2);
                    cloudCtx.fill();
                  }
                }
                return new THREE.CanvasTexture(cloudCanvas);
              }, [])}
            />
          </mesh>
        )}

        {/* 3D Rings for Saturn / Uranus */}
        {planet.hasRings && planet.ringInnerRadius && (
          <mesh
            ref={ringRef}
            rotation={planet.id === "uranus" ? [Math.PI / 1.1, 0, 0] : [Math.PI / 2.3, 0, 0]}
            castShadow
            receiveShadow
          >
            <ringGeometry args={[planet.size * planet.ringInnerRadius, planet.size * planet.ringOuterRadius, 64]} />
            <meshStandardMaterial
              map={ringTexture}
              side={THREE.DoubleSide}
              transparent
              opacity={0.8}
            />
          </mesh>
        )}

        {/* 3D Atmospheric Scatter Glow Overlay */}
        {planet.id !== "sun" && (
          <mesh scale={[1.15, 1.15, 1.15]}>
            <sphereGeometry args={[planet.size, 32, 32]} />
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

        {/* Sun Core Corona Light */}
        {planet.id === "sun" && (
          <>
            <pointLight intensity={100} distance={500} decay={1.5} color="#ffa500" />
            <mesh scale={[1.25, 1.25, 1.25]}>
              <sphereGeometry args={[planet.size, 32, 32]} />
              <shaderMaterial
                vertexShader={AtmosphereShader.vertexShader}
                fragmentShader={AtmosphereShader.fragmentShader}
                uniforms={{
                  uColor: { value: new THREE.Color("#ff5500") }
                }}
                blending={THREE.AdditiveBlending}
                side={THREE.BackSide}
                transparent
                depthWrite={false}
              />
            </mesh>
          </>
        )}

        {/* Telemetry HTML tags projected in 3D */}
        {showLabels && (
          <Html
            distanceFactor={planet.id === "sun" ? 40 : 25}
            position={[0, planet.size * 1.6, 0]}
            center
            style={{ pointerEvents: "none" }}
          >
            <div
              className={`px-3 py-1 rounded-full border text-xs font-orbitron transition-all duration-300 ${
                isSelected
                  ? "bg-cyber-blue/20 border-cyber-blue text-cyber-blue scale-110 shadow-glow-blue"
                  : isHovered
                  ? "bg-white/10 border-white/40 text-white scale-105"
                  : "bg-space-black/60 border-white/10 text-white/50"
              }`}
            >
              {planet.name}
            </div>
          </Html>
        )}
      </group>
    </group>
  );
};
export default Planet;
