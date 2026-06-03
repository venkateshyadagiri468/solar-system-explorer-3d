import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import * as THREE from "three";

export const StarsBg = () => {
  const dustRef = useRef();
  
  // Create random points for space dust
  const [positions, speeds] = useMemo(() => {
    const count = 400;
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    
    for (let i = 0; i < count; i++) {
      // Place dust within a large sphere around system
      const r = 50 + Math.random() * 250;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
      
      spd[i] = 0.05 + Math.random() * 0.15; // float speed
    }
    return [pos, spd];
  }, []);

  useFrame((state, delta) => {
    if (dustRef.current) {
      const positionsArray = dustRef.current.geometry.attributes.position.array;
      const count = positionsArray.length / 3;
      
      for (let i = 0; i < count; i++) {
        // Slowly float dust downward on the Y axis
        positionsArray[i * 3 + 1] -= speeds[i] * delta * 5;
        
        // Wrap around if dust goes too low
        if (positionsArray[i * 3 + 1] < -200) {
          positionsArray[i * 3 + 1] = 200;
        }
      }
      dustRef.current.geometry.attributes.position.needsUpdate = true;
      // Rotate the entire dust field slightly
      dustRef.current.rotation.y += delta * 0.005;
      dustRef.current.rotation.x += delta * 0.002;
    }
  });

  return (
    <>
      {/* Background Star Layers (Deep Parallax) */}
      <Stars
        radius={150}
        depth={100}
        count={5000}
        factor={4}
        saturation={0.5}
        fade
        speed={0.8}
      />
      <Stars
        radius={300}
        depth={50}
        count={2000}
        factor={8}
        saturation={1.0}
        fade
        speed={1.5}
      />
      
      {/* Foreground Drifting Space Dust Particles */}
      <points ref={dustRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#00f0ff"
          size={0.4}
          transparent
          opacity={0.65}
          sizeWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </>
  );
};
