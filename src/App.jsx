import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { SimulationProvider } from "./context/SimulationContext";
import Home from "./pages/Home/Home";
import Explorer from "./pages/Explorer/Explorer";
import PlanetDetails from "./pages/PlanetDetails/PlanetDetails";
import Compare from "./pages/Compare/Compare";
import Quiz from "./pages/Quiz/Quiz";
import "./App.css";

function App() {
  return (
    <SimulationProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explorer" element={<Explorer />} />
          <Route path="/planet/:id" element={<PlanetDetails />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/quiz" element={<Quiz />} />
        </Routes>
      </Router>
    </SimulationProvider>
  );
}

export default App;
