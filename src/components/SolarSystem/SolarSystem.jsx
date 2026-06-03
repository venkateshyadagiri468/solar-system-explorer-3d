import React, { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { useSimulation } from "../../context/SimulationContext";
import { Planet } from "../Planet/Planet";
import { StarsBg } from "../Stars/StarsBg";
import { Nebula } from "../Nebula/Nebula";

// Camera controller component to handle smooth cinematic transitions and planet tracking
const CameraController = ({ controlsRef }) => {
  const { selectedPlanet, currentDate } = useSimulation();
  const { camera } = useThree();

  useFrame(() => {
    let targetX = 0;
    let targetY = 0;
    let targetZ = 0;

    // Overview default camera position
    let camTargetX = 0;
    let camTargetY = 40;
    let camTargetZ = 80;

    if (selectedPlanet) {
      const orbitRadiusVal = selectedPlanet.orbitRadius || 0;
      const orbitSpeedVal = selectedPlanet.orbitSpeed || 0;
      
      let px = 0;
      let pz = 0;

      if (orbitRadiusVal > 0) {
        // Recalculate planet's current coordinates using same master clock formula
        const timeSec = currentDate.getTime() / 15000;
        const angle = timeSec * orbitSpeedVal + (selectedPlanet.id.charCodeAt(0) * 3);
        px = Math.cos(angle) * orbitRadiusVal;
        pz = Math.sin(angle) * orbitRadiusVal;
      }

      targetX = px;
      targetY = 0;
      targetZ = pz;

      // Adjust camera distance relative to selected planet's size
      const offset = selectedPlanet.size * 3.5 + 4;
      camTargetX = px + offset;
      camTargetY = offset * 0.7;
      camTargetZ = pz + offset;
    }

    // 1. Smoothly interpolate OrbitControls lookAt target
    if (controlsRef.current) {
      controlsRef.current.target.x = THREE.MathUtils.lerp(controlsRef.current.target.x, targetX, 0.05);
      controlsRef.current.target.y = THREE.MathUtils.lerp(controlsRef.current.target.y, targetY, 0.05);
      controlsRef.current.target.z = THREE.MathUtils.lerp(controlsRef.current.target.z, targetZ, 0.05);
    }

    // 2. Smoothly interpolate camera 3D coordinates
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, camTargetX, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, camTargetY, 0.05);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, camTargetZ, 0.05);

    if (controlsRef.current) {
      controlsRef.current.update();
    }
  });

  return null;
};

// Main Solar System Canvas Assembler
export const SolarSystem = () => {
  const { planets } = useSimulation();
  const controlsRef = useRef();

  return (
    <>
      {/* 3D Scene Ambient Illumination */}
      <ambientLight intensity={0.3} />
      
      {/* Sun glow shadow-casting source */}
      <pointLight 
        position={[0, 0, 0]} 
        intensity={200} 
        distance={600} 
        decay={1.2} 
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />

      {/* Stars, Dust, and Nebula Space Fields */}
      <StarsBg />
      <Nebula />

      {/* Render the Sun and Planets loop */}
      {planets.map((planet) => (
        <Planet key={planet.id} planet={planet} />
      ))}

      {/* Orbit controls for pan, zoom and orbit rotation */}
      <OrbitControls
        ref={controlsRef}
        enableDamping={true}
        dampingFactor={0.05}
        maxDistance={250}
        minDistance={5}
        maxPolarAngle={Math.PI / 2.05} // prevent going underneath flat plane too much
      />

      {/* Camera Fly-to script */}
      <CameraController controlsRef={controlsRef} />
    </>
  );
};

export default SolarSystem;
