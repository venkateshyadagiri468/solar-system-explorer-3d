import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { useSimulation } from "../../context/SimulationContext";
import { SolarSystem } from "../../components/SolarSystem/SolarSystem";
import { Navbar } from "../../components/Navbar/Navbar";
import { Sidebar } from "../../components/UI/Sidebar";
import { TimeControls } from "../../components/UI/TimeControls";
import { motion } from "framer-motion";
import { Activity, CircleDot, RefreshCw } from "lucide-react";

// Left overlay showing overall telemetry status of the simulation lab
const SimulationDiagnosticsPanel = () => {
  const { simulationSpeed, isPaused, currentDate, selectedPlanet } = useSimulation();

  return (
    <div className="fixed top-24 left-4 z-30 pointer-events-none hidden lg:block w-64">
      <div className="glass-panel rounded-2xl p-4 space-y-4 pointer-events-auto shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
        {/* Title */}
        <div className="flex items-center gap-2 pb-2 border-b border-white/5">
          <Activity className="w-4 h-4 text-cyber-blue text-glow-blue animate-pulse" />
          <span className="text-[10px] font-orbitron font-bold tracking-widest text-white">
            LAB DIAGNOSTICS
          </span>
        </div>

        {/* Vectors */}
        <div className="space-y-2 text-[10px] font-orbitron">
          <div className="flex justify-between">
            <span className="text-white/40">SIMULATION ENGINE:</span>
            <span className={isPaused ? "text-solar-gold font-bold" : "text-cyber-blue font-bold text-glow-blue"}>
              {isPaused ? "PAUSED" : "ACTIVE"}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-white/40">TIME ROTATION DILATION:</span>
            <span className="text-white">{simulationSpeed}x</span>
          </div>

          <div className="flex justify-between">
            <span className="text-white/40">VECTOR FIELD TARGET:</span>
            <span className="text-cyber-blue truncate max-w-[120px]">
              {selectedPlanet ? selectedPlanet.name.toUpperCase() : "COSMIC OVERVIEW"}
            </span>
          </div>

          {selectedPlanet && selectedPlanet.id !== "sun" && (
            <>
              <div className="flex justify-between">
                <span className="text-white/40">ORBITAL VELOCITY:</span>
                <span className="text-white">
                  {(parseFloat(selectedPlanet.orbitSpeed) * 300).toFixed(2)} km/s
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/40">AXIAL ORIENTATION:</span>
                <span className="text-white">
                  {(selectedPlanet.rotationSpeed * 50).toFixed(1)}° Incl
                </span>
              </div>
            </>
          )}
        </div>

        {/* Pulsing indicator */}
        <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[8px] font-orbitron text-white/30 tracking-widest">
          <div className="flex items-center gap-1">
            <CircleDot className="w-2.5 h-2.5 text-cyber-blue fill-cyber-blue/30" />
            <span>CORE FEED OK</span>
          </div>
          <span>FPS: 60.00</span>
        </div>
      </div>
    </div>
  );
};

export const Explorer = () => {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-space-black select-none flex flex-col">
      {/* Navbar overlay */}
      <Navbar />

      {/* R3F 3D Canvas */}
      <div className="w-full h-full z-10 canvas-container">
        <Suspense
          fallback={
            <div className="w-full h-full flex flex-col justify-center items-center gap-4 bg-space-black text-white font-orbitron">
              <RefreshCw className="w-8 h-8 text-cyber-blue animate-spin shadow-glow-blue" />
              <span className="text-xs tracking-widest text-glow-blue text-cyber-blue animate-pulse">
                INITIALIZING 3D ORBITAL MATRIX...
              </span>
            </div>
          }
        >
          <Canvas
            shadows
            camera={{ position: [0, 45, 95], fov: 50, near: 0.1, far: 2000 }}
            gl={{ antialias: true, logarithmicDepthBuffer: true }}
          >
            <color attach="background" args={["#020205"]} />
            <SolarSystem />
          </Canvas>
        </Suspense>
      </div>

      {/* SpaceX Telemetry diagnostic log overlay */}
      <SimulationDiagnosticsPanel />

      {/* Diagnostics slide-out telemetry sidebar */}
      <Sidebar />

      {/* Bottom controller HUD overlay */}
      <TimeControls />
    </div>
  );
};

export default Explorer;
