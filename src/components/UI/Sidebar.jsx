import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useSimulation } from "../../context/SimulationContext";
import { X, ArrowRight, Eye, Shield, Globe, Wind, Landmark, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const Sidebar = () => {
  const { selectedPlanet, setSelectedPlanet } = useSimulation();
  const [activeTab, setActiveTab] = useState("specs"); // 'specs', 'facts', 'missions'

  if (!selectedPlanet) return null;

  const handleClose = () => {
    setSelectedPlanet(null);
  };

  return (
    <div className="fixed top-20 right-4 bottom-28 w-full max-w-[420px] z-30 pointer-events-none">
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedPlanet.id}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 100 }}
          transition={{ type: "spring", stiffness: 300, damping: 28 }}
          className="w-full h-full glass-panel-heavy rounded-2xl flex flex-col pointer-events-auto overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.6)]"
        >
          {/* 1. Header Block */}
          <div className="p-5 border-b border-white/5 relative flex justify-between items-start">
            <div>
              <span className="text-[10px] font-orbitron font-bold tracking-widest text-cyber-blue text-glow-blue uppercase">
                {selectedPlanet.id === "sun" ? "STELLAR CORE DIAGNOSTICS" : "PLANETARY TELEMETRY"}
              </span>
              <h2 className="text-3xl font-orbitron font-extrabold text-white leading-tight mt-1">
                {selectedPlanet.name.toUpperCase()}
              </h2>
              <p className="text-xs text-white/50 italic mt-0.5">{selectedPlanet.tagline}</p>
            </div>
            
            <button
              onClick={handleClose}
              className="p-1.5 rounded-full hover:bg-white/10 text-white/60 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* 2. Navigation Tabs */}
          <div className="flex border-b border-white/5 px-2 py-1 bg-white/5">
            {[
              { id: "specs", label: "METRICS" },
              { id: "facts", label: "FACTS" },
              { id: "missions", label: "MISSIONS" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-2 text-[10px] font-orbitron tracking-widest transition-all rounded-md ${
                  activeTab === tab.id
                    ? "text-cyber-blue bg-white/5 font-bold text-glow-blue"
                    : "text-white/40 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* 3. Tab Contents (Scrollable) */}
          <div className="flex-1 overflow-y-auto p-5 hide-scrollbar space-y-5">
            
            {activeTab === "specs" && (
              <>
                {/* Description */}
                <div>
                  <p className="text-xs text-white/70 leading-relaxed font-light">
                    {selectedPlanet.description}
                  </p>
                </div>

                {/* Telemetry Stats Grid */}
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: "DISTANCE", val: selectedPlanet.distanceFromSun, icon: Globe },
                    { label: "DIAMETER", val: selectedPlanet.diameter, icon: Shield },
                    { label: "GRAVITY", val: selectedPlanet.gravity, icon: Landmark },
                    { label: "MOONS", val: selectedPlanet.moons, icon: HelpCircle },
                    { label: "ORBIT PERIOD", val: selectedPlanet.orbitalPeriod, icon: Landmark },
                    { label: "ROTATION", val: selectedPlanet.rotationalPeriod, icon: Wind }
                  ].map((stat, i) => (
                    <div key={i} className="bg-white/5 border border-white/5 rounded-xl p-3 flex flex-col justify-between">
                      <span className="text-[9px] font-orbitron text-white/30 tracking-widest">{stat.label}</span>
                      <span className="text-xs font-orbitron font-bold text-white mt-1 break-words">{stat.val}</span>
                    </div>
                  ))}
                </div>

                {/* Atmosphere Composition bars */}
                {selectedPlanet.atmosphereComposition && (
                  <div className="space-y-2 bg-white/5 border border-white/5 rounded-xl p-4">
                    <h3 className="text-[10px] font-orbitron tracking-wider text-cyber-blue font-bold">ATMOSPHERE CONSTITUENTS</h3>
                    <div className="space-y-2 mt-2">
                      {selectedPlanet.atmosphereComposition.map((gas, index) => (
                        <div key={index} className="space-y-1">
                          <div className="flex justify-between text-[10px] font-orbitron text-white/70">
                            <span>{gas.name}</span>
                            <span>{gas.percentage}%</span>
                          </div>
                          <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-cyber-blue rounded-full"
                              style={{ width: `${gas.percentage}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}

            {activeTab === "facts" && (
              <div className="space-y-3">
                {selectedPlanet.funFacts.map((fact, index) => (
                  <div
                    key={index}
                    className="p-4 bg-white/5 border border-white/5 rounded-xl flex gap-3 text-xs leading-relaxed text-white/80 font-light"
                  >
                    <span className="font-orbitron font-bold text-cyber-blue text-glow-blue">0{index + 1}</span>
                    <p>{fact}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "missions" && (
              <div className="space-y-4">
                {selectedPlanet.missions.length > 0 ? (
                  selectedPlanet.missions.map((mission, index) => (
                    <div
                      key={index}
                      className="p-4 bg-white/5 border border-white/5 rounded-xl space-y-2"
                    >
                      <div className="flex justify-between items-center">
                        <h4 className="text-xs font-orbitron font-bold text-white tracking-wider">
                          {mission.name.toUpperCase()}
                        </h4>
                        <span className="px-2 py-0.5 bg-cyber-blue/15 border border-cyber-blue/20 text-cyber-blue font-orbitron text-[9px] rounded-full">
                          {mission.year}
                        </span>
                      </div>
                      <div className="text-[9px] font-orbitron text-white/40 tracking-wider">
                        AGENCY: {mission.agency.toUpperCase()}
                      </div>
                      <p className="text-xs text-white/70 font-light leading-relaxed">
                        {mission.objective}
                      </p>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-white/40 text-xs font-orbitron">
                    NO DIRECT SURFACE LANDING MISSIONS
                  </div>
                )}
              </div>
            )}

          </div>

          {/* 4. Action Button Footer */}
          <div className="p-4 bg-white/5 border-t border-white/5 flex gap-2">
            <Link
              to={`/planet/${selectedPlanet.id}`}
              className="flex-1 py-3 px-4 bg-cyber-blue text-space-black font-orbitron font-bold text-xs tracking-widest text-center rounded-xl flex justify-center items-center gap-2 hover:bg-white transition-all shadow-glow-blue"
            >
              <Eye className="w-4 h-4" />
              INSPECT TELEMETRY
            </Link>
          </div>

        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Sidebar;
