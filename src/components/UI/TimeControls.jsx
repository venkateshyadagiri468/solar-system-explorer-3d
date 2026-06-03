import React from "react";
import { useSimulation } from "../../context/SimulationContext";
import { Play, Pause, Grid, Type, FastForward } from "lucide-react";

export const TimeControls = () => {
  const {
    simulationSpeed,
    setSimulationSpeed,
    isPaused,
    setIsPaused,
    showOrbits,
    setShowOrbits,
    showLabels,
    setShowLabels,
    currentDate
  } = useSimulation();

  // Helper to format simulation time
  const formatSimTime = (date) => {
    const day = String(date.getDate()).padStart(2, "0");
    const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const seconds = String(date.getSeconds()).padStart(2, "0");
    return `${day} ${month} ${year} // ${hours}:${minutes}:${seconds} UTC`;
  };

  const handleSpeedChange = (speed) => {
    setSimulationSpeed(speed);
    if (isPaused && speed > 0) {
      setIsPaused(false);
    }
  };

  const handlePlayPause = () => {
    setIsPaused(!isPaused);
  };

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-4xl glass-panel px-6 py-4 rounded-2xl flex flex-col md:flex-row gap-4 items-center justify-between z-40 shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
      
      {/* 1. Simulation Date Telemetry */}
      <div className="flex flex-col items-center md:items-start">
        <span className="text-[9px] font-orbitron tracking-widest text-white/40">SIMULATION TIME DIAL</span>
        <span className="text-sm font-orbitron font-bold text-cyber-blue text-glow-blue select-all">
          {formatSimTime(currentDate)}
        </span>
      </div>

      {/* 2. Central Playback Controls */}
      <div className="flex items-center gap-2">
        {/* Play / Pause */}
        <button
          onClick={handlePlayPause}
          className={`p-2 rounded-full border transition-all ${
            isPaused
              ? "bg-solar-gold/20 border-solar-gold text-solar-gold shadow-glow-gold"
              : "bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20 text-white"
          }`}
          title={isPaused ? "Resume simulation" : "Pause simulation"}
        >
          {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
        </button>

        <span className="w-px h-6 bg-white/10 mx-1" />

        {/* Speed multipliers */}
        {[1, 10, 100, 1000].map((speed) => {
          const isActive = simulationSpeed === speed && !isPaused;
          return (
            <button
              key={speed}
              onClick={() => handleSpeedChange(speed)}
              className={`px-3 py-1.5 rounded-md font-orbitron text-xs tracking-wider border transition-all ${
                isActive
                  ? "bg-cyber-blue/20 border-cyber-blue text-cyber-blue shadow-glow-blue font-bold"
                  : "bg-white/5 border-white/10 hover:bg-white/10 text-white/70 hover:text-white"
              }`}
            >
              {speed === 1 ? "REALTIME" : `${speed}x`}
            </button>
          );
        })}
      </div>

      {/* 3. Render Settings Toggles */}
      <div className="flex items-center gap-2">
        {/* Toggle Orbits */}
        <button
          onClick={() => setShowOrbits(!showOrbits)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md font-orbitron text-xs tracking-widest border transition-all ${
            showOrbits
              ? "bg-white/10 border-white/30 text-white font-semibold"
              : "bg-space-black/40 border-white/5 text-white/30"
          }`}
          title="Toggle orbit lines visibility"
        >
          <Grid className="w-3.5 h-3.5" />
          <span>GRID</span>
        </button>

        {/* Toggle Labels */}
        <button
          onClick={() => setShowLabels(!showLabels)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md font-orbitron text-xs tracking-widest border transition-all ${
            showLabels
              ? "bg-white/10 border-white/30 text-white font-semibold"
              : "bg-space-black/40 border-white/5 text-white/30"
          }`}
          title="Toggle planet text tags visibility"
        >
          <Type className="w-3.5 h-3.5" />
          <span>TAGS</span>
        </button>
      </div>

    </div>
  );
};

export default TimeControls;
