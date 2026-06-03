import React, { useMemo } from "react";
import * as THREE from "three";
import { useSimulation } from "../../context/SimulationContext";

export const Orbit = ({ radius, color, isHovered, isSelected }) => {
  const { showOrbits } = useSimulation();

  if (!showOrbits) return null;

  // Generate coordinates for a circular loop on the X-Z plane
  const points = useMemo(() => {
    const pts = [];
    const segments = 128;
    for (let i = 0; i <= segments; i++) {
      const theta = (i / segments) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(theta) * radius, 0, Math.sin(theta) * radius));
    }
    return pts;
  }, [radius]);

  // Determine line opacity based on states
  const opacity = useMemo(() => {
    if (isSelected) return 0.75;
    if (isHovered) return 0.5;
    return 0.18; // default subtle grid line
  }, [isHovered, isSelected]);

  return (
    <lineLoop>
      <bufferGeometry attach="geometry" />
      <primitive object={new THREE.BufferGeometry().setFromPoints(points)} attach="geometry" />
      <lineBasicMaterial
        attach="material"
        color={isSelected ? "#00f0ff" : color}
        transparent
        opacity={opacity}
        linewidth={1}
      />
    </lineLoop>
  );
};
export default Orbit;
