import React, { createContext, useContext, useState, useEffect } from "react";
import { planetsData } from "../data/planets";

const SimulationContext = createContext(null);

export const SimulationProvider = ({ children }) => {
  const [selectedPlanet, setSelectedPlanet] = useState(null);
  const [hoveredPlanet, setHoveredPlanet] = useState(null);
  const [simulationSpeed, setSimulationSpeed] = useState(1); // 0 (paused), 1, 10, 100, 1000
  const [isPaused, setIsPaused] = useState(false);
  const [showOrbits, setShowOrbits] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [currentDate, setCurrentDate] = useState(new Date());
  
  // Quiz progress
  const [quizScore, setQuizScore] = useState(0);
  const [quizHighScore, setQuizHighScore] = useState(() => {
    const saved = localStorage.getItem("cosmic_quiz_high_score");
    return saved ? parseInt(saved, 10) : 0;
  });
  
  // Planet comparison selections: stores the IDs of two planets to compare
  const [comparePlanets, setComparePlanets] = useState(["earth", "mars"]);

  // Update dates based on speed multiplier
  useEffect(() => {
    if (isPaused || simulationSpeed === 0) return;
    
    const interval = setInterval(() => {
      setCurrentDate((prevDate) => {
        // 1 second real-time = speed * 1 day/hour/etc in simulation
        // For visual immersion, advance simulation date faster at high speeds
        const timeMultiplier = simulationSpeed * 60 * 1000 * 20; // scale date change
        return new Date(prevDate.getTime() + timeMultiplier);
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isPaused, simulationSpeed]);

  const selectPlanetById = (id) => {
    if (!id) {
      setSelectedPlanet(null);
      return;
    }
    const planet = planetsData.find((p) => p.id.toLowerCase() === id.toLowerCase());
    if (planet) {
      setSelectedPlanet(planet);
    } else {
      setSelectedPlanet(null);
    }
  };

  const updateQuizHighScore = (score) => {
    if (score > quizHighScore) {
      setQuizHighScore(score);
      localStorage.setItem("cosmic_quiz_high_score", score.toString());
    }
  };

  return (
    <SimulationContext.Provider
      value={{
        planets: planetsData,
        selectedPlanet,
        setSelectedPlanet,
        selectPlanetById,
        hoveredPlanet,
        setHoveredPlanet,
        simulationSpeed,
        setSimulationSpeed,
        isPaused,
        setIsPaused,
        showOrbits,
        setShowOrbits,
        showLabels,
        setShowLabels,
        currentDate,
        setCurrentDate,
        comparePlanets,
        setComparePlanets,
        quizScore,
        setQuizScore,
        quizHighScore,
        updateQuizHighScore
      }}
    >
      {children}
    </SimulationContext.Provider>
  );
};

export const useSimulation = () => {
  const context = useContext(SimulationContext);
  if (!context) {
    throw new Error("useSimulation must be used within a SimulationProvider");
  }
  return context;
};
