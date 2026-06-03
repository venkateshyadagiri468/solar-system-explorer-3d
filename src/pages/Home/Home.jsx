import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import * as THREE from "three";
import { StarsBg } from "../../components/Stars/StarsBg";
import { Nebula } from "../../components/Nebula/Nebula";
import { Globe, Compass, Shield, Award } from "lucide-react";

// A simplified 3D rotating Sun for the home page background
const HomeSun = () => {
  const sunRef = useRef();

  useFrame((state) => {
    if (sunRef.current) {
      sunRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
    }
  });

  return (
    <mesh ref={sunRef}>
      <sphereGeometry args={[2.5, 32, 32]} />
      <meshBasicMaterial color="#ffa500" wireframe />
      {/* Outer Corona Glow */}
      <pointLight intensity={30} distance={100} color="#ffa500" />
    </mesh>
  );
};

// Simplified orbital paths for background visual structure
const HomeOrbits = () => {
  const radii = [6, 9, 12, 16, 21];
  return (
    <group rotation={[Math.PI / 6, 0, 0]}>
      {radii.map((radius, idx) => {
        const points = [];
        const segments = 64;
        for (let i = 0; i <= segments; i++) {
          const theta = (i / segments) * Math.PI * 2;
          points.push(new THREE.Vector3(Math.cos(theta) * radius, 0, Math.sin(theta) * radius));
        }
        const geom = new THREE.BufferGeometry().setFromPoints(points);
        return (
          <lineLoop key={idx}>
            <primitive object={geom} attach="geometry" />
            <lineBasicMaterial attach="material" color="#00f0ff" transparent opacity={0.15 - idx * 0.02} />
          </lineLoop>
        );
      })}
    </group>
  );
};

export const Home = () => {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-space-black flex flex-col items-center justify-between text-white font-sans">
      
      {/* 1. Immersive 3D Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 4, 18], fov: 60 }}>
          <ambientLight intensity={0.2} />
          <StarsBg />
          <Nebula />
          <HomeSun />
          <HomeOrbits />
        </Canvas>
      </div>

      {/* Decorative top grid indicator */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,240,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,240,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none z-10" />

      {/* Glow gradient overlays */}
      <div className="absolute top-0 left-0 w-full h-1/3 bg-gradient-to-b from-space-black via-transparent to-transparent pointer-events-none z-10" />
      <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-space-black via-transparent to-transparent pointer-events-none z-10" />

      {/* 2. Top Navigation Telemetry Header */}
      <header className="w-full max-w-7xl px-8 py-6 flex justify-between items-center z-20">
        <div className="flex items-center gap-3">
          <span className="font-orbitron font-extrabold text-2xl tracking-widest text-glow-blue text-cyber-blue">
            COSMIC
          </span>
          <span className="h-4 w-px bg-white/20 hidden sm:block" />
          <span className="text-[10px] font-orbitron tracking-wider text-white/40 hidden sm:block">
            ORBITAL DIAGNOSTICS LAB
          </span>
        </div>
        <div className="text-[10px] font-orbitron text-right text-cyber-blue/80 tracking-widest bg-cyber-blue/5 border border-cyber-blue/20 px-3 py-1 rounded-sm shadow-glow-blue">
          SYSTEM HEALTH: NOMINAL // CORE: V4.3
        </div>
      </header>

      {/* 3. Hero Main Content (Center) */}
      <main className="w-full max-w-4xl px-8 flex flex-col items-center text-center z-20 my-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-2"
        >
          <span className="text-xs font-orbitron text-cyber-blue tracking-[0.4em] uppercase text-glow-blue">
            Interactive Telemetry System
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.1 }}
          className="text-5xl md:text-8xl font-orbitron font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-cyber-blue leading-none mb-6 drop-shadow-[0_5px_15px_rgba(0,240,255,0.1)]"
        >
          SOLAR SYSTEM<br />EXPLORER
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="max-w-xl text-sm md:text-base text-white/60 mb-8 leading-relaxed font-light tracking-wide"
        >
          A premium, physics-scaled diagnostic laboratory mapping the celestial orbits and physical telemetry profiles of our neighborhood. Programmed with customizable speed multipliers and comparative analytics engines.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full"
        >
          <Link
            to="/explorer"
            className="group relative px-8 py-4 bg-cyber-blue text-space-black font-orbitron font-bold text-sm tracking-widest rounded-sm overflow-hidden transition-all duration-300 hover:bg-white hover:scale-105 active:scale-95 shadow-glow-blue hover:shadow-[0_0_25px_rgba(255,255,255,0.4)]"
          >
            <div className="absolute inset-0 bg-white/20 translate-y-full transition-transform duration-300 group-hover:translate-y-0" />
            ENGAGE MISSION THRUSTERS
          </Link>
          
          <Link
            to="/quiz"
            className="px-6 py-4 bg-white/5 border border-white/10 hover:border-white/30 text-white font-orbitron text-xs tracking-widest rounded-sm transition-all hover:bg-white/10"
          >
            ACADEMY BOARDING
          </Link>
        </motion.div>
      </main>

      {/* 4. Bottom Specs Dashboard Footer */}
      <footer className="w-full max-w-7xl px-8 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 z-20 border-t border-white/5 bg-space-black/80 backdrop-blur-md">
        <div className="flex gap-4 items-center">
          <div className="p-3 bg-cyber-blue/10 text-cyber-blue rounded-md border border-cyber-blue/20">
            <Globe className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xl font-orbitron font-bold">8</div>
            <div className="text-[10px] text-white/40 tracking-wider font-orbitron uppercase">Active Planets</div>
          </div>
        </div>

        <div className="flex gap-4 items-center">
          <div className="p-3 bg-solar-gold/10 text-solar-gold rounded-md border border-solar-gold/20">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xl font-orbitron font-bold">Realtime</div>
            <div className="text-[10px] text-white/40 tracking-wider font-orbitron uppercase">Simulated Physics</div>
          </div>
        </div>

        <div className="flex gap-4 items-center">
          <div className="p-3 bg-nebula-purple/10 text-nebula-purple rounded-md border border-nebula-purple/20">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xl font-orbitron font-bold">3D Render</div>
            <div className="text-[10px] text-white/40 tracking-wider font-orbitron uppercase">Procedural Shaders</div>
          </div>
        </div>

        <div className="flex gap-4 items-center">
          <div className="p-3 bg-plasma-pink/10 text-plasma-pink rounded-md border border-plasma-pink/20">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xl font-orbitron font-bold">Academy</div>
            <div className="text-[10px] text-white/40 tracking-wider font-orbitron uppercase">Space Academy Quiz</div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
