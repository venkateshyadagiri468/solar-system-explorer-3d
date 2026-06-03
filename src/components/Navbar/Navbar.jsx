import React, { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useSimulation } from "../../context/SimulationContext";
import { Search, Compass, BarChart2, Award, Home, X } from "lucide-react";

export const Navbar = () => {
  const { planets, selectPlanetById, selectedPlanet } = useSimulation();
  const location = useLocation();

  const [searchQuery, setSearchQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchRef = useRef(null);

  // Filter planets based on search query (fuzzy search)
  const suggestions = searchQuery.trim()
    ? planets.filter((planet) =>
        planet.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const handleSelectSuggestion = (id) => {
    selectPlanetById(id);
    setSearchQuery("");
    setShowSuggestions(false);
  };

  const handleClearSelection = () => {
    selectPlanetById(null);
  };

  // Close search suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-7xl glass-panel px-6 py-3 rounded-full flex justify-between items-center z-50 shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
      
      {/* 1. Left Side: Brand Logo */}
      <Link to="/" className="flex items-center gap-2 group">
        <span className="font-orbitron font-extrabold text-xl tracking-widest text-cyber-blue text-glow-blue transition-transform duration-300 group-hover:scale-105">
          COSMIC
        </span>
      </Link>

      {/* 2. Middle: Search Autocomplete Input */}
      {location.pathname === "/explorer" && (
        <div ref={searchRef} className="relative hidden md:block w-72">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 absolute left-3 text-white/40" />
            <input
              type="text"
              placeholder="Search celestial bodies..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              className="w-full bg-space-black/50 border border-white/10 focus:border-cyber-blue/50 text-white rounded-full pl-9 pr-8 py-1.5 text-xs font-orbitron tracking-wider outline-none transition-all placeholder:text-white/30"
            />
            {selectedPlanet ? (
              <button
                onClick={handleClearSelection}
                className="absolute right-3 p-0.5 rounded-full hover:bg-white/10 text-white/50 hover:text-white transition-colors"
                title="Clear selected target"
              >
                <X className="w-3 h-3" />
              </button>
            ) : null}
          </div>

          {/* Autocomplete suggestions dropdown */}
          {showSuggestions && suggestions.length > 0 && (
            <ul className="absolute top-full left-0 w-full mt-2 glass-panel-heavy rounded-xl overflow-hidden py-1 border border-white/10 shadow-[0_10px_25px_rgba(0,0,0,0.8)]">
              {suggestions.map((planet) => (
                <li key={planet.id}>
                  <button
                    onClick={() => handleSelectSuggestion(planet.id)}
                    className="w-full text-left px-4 py-2 text-xs font-orbitron tracking-widest text-white/80 hover:text-cyber-blue hover:bg-white/5 flex justify-between items-center transition-colors"
                  >
                    <span>{planet.name.toUpperCase()}</span>
                    <span className="text-[9px] text-white/30 font-light">
                      {planet.id === "sun" ? "STAR" : "PLANET"}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {/* 3. Right Side: Dashboard Navigation Anchors */}
      <div className="flex items-center gap-1 sm:gap-2">
        <Link
          to="/"
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-orbitron tracking-widest transition-all ${
            location.pathname === "/"
              ? "bg-white/10 text-white"
              : "text-white/60 hover:text-white hover:bg-white/5"
          }`}
        >
          <Home className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">BASE</span>
        </Link>

        <Link
          to="/explorer"
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-orbitron tracking-widest transition-all ${
            location.pathname === "/explorer"
              ? "bg-cyber-blue/15 text-cyber-blue border border-cyber-blue/20 text-glow-blue"
              : "text-white/60 hover:text-white hover:bg-white/5"
          }`}
        >
          <Compass className="w-3.5 h-3.5" />
          <span>EXPLORER</span>
        </Link>

        <Link
          to="/compare"
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-orbitron tracking-widest transition-all ${
            location.pathname === "/compare"
              ? "bg-cyber-blue/15 text-cyber-blue border border-cyber-blue/20 text-glow-blue"
              : "text-white/60 hover:text-white hover:bg-white/5"
          }`}
        >
          <BarChart2 className="w-3.5 h-3.5" />
          <span>COMPARE</span>
        </Link>

        <Link
          to="/quiz"
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-orbitron tracking-widest transition-all ${
            location.pathname === "/quiz"
              ? "bg-cyber-blue/15 text-cyber-blue border border-cyber-blue/20 text-glow-blue"
              : "text-white/60 hover:text-white hover:bg-white/5"
          }`}
        >
          <Award className="w-3.5 h-3.5" />
          <span>ACADEMY</span>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
