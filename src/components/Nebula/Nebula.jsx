import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export const Nebula = () => {
  const shaderRef = useRef();

  useFrame((state) => {
    if (shaderRef.current) {
      shaderRef.current.uniforms.uTime.value = state.clock.getElapsedTime() * 0.02; // slow drift
    }
  });

  // Vertex Shader
  const vertexShader = `
    varying vec2 vUv;
    varying vec3 vNormal;
    void main() {
      vUv = uv;
      vNormal = normalize(normalMatrix * normal);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `;

  // Fragment Shader (Fractional Brownian Motion Noise Swirl)
  const fragmentShader = `
    uniform float uTime;
    varying vec2 vUv;
    varying vec3 vNormal;

    // Direct noise generator
    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
        mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), 
        u.y
      );
    }

    // Fractional Brownian Motion
    float fbm(vec2 p) {
      float v = 0.0;
      float a = 0.5;
      vec2 shift = vec2(100.0);
      mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.5));
      for (int i = 0; i < 4; ++i) {
        v += a * noise(p);
        p = rot * p * 2.0 + shift;
        a *= 0.5;
      }
      return v;
    }

    void main() {
      // Scale uv for nebula resolution
      vec2 uv = vUv * 3.0;
      
      // Swirling warp variables
      vec2 q = vec2(
        fbm(uv + vec2(0.0, 0.0)),
        fbm(uv + vec2(5.2, 1.3))
      );
      
      vec2 r = vec2(
        fbm(uv + 2.0 * q + vec2(1.7, 9.2) + uTime * 0.7),
        fbm(uv + 2.0 * q + vec2(8.3, 2.8) + uTime * 0.5)
      );
      
      float f = fbm(uv + q * r);
      
      // Color palette for deep space
      vec3 spaceBlack = vec3(0.005, 0.005, 0.015);
      vec3 nebulaPurple = vec3(0.08, 0.02, 0.15); // Dark Purple
      vec3 nebulaCyan = vec3(0.01, 0.06, 0.12);   // Deep Space Teal/Blue
      vec3 nebulaMagenta = vec3(0.12, 0.01, 0.08); // Deep Magenta
      
      // Blending based on the noise map
      vec3 color = mix(spaceBlack, nebulaPurple, f);
      color = mix(color, nebulaCyan, dot(q, r) * 0.9);
      color = mix(color, nebulaMagenta, r.y * 0.6);
      
      // Subtle glowing highlights
      color += vec3(0.03, 0.02, 0.05) * f * f * 1.5;
      
      // Soften color toward outer boundaries
      gl_FragColor = vec4(color, 0.95);
    }
  `;

  return (
    <mesh scale={[-1, 1, 1]}> {/* Render on inside */}
      <sphereGeometry args={[500, 32, 32]} />
      <shaderMaterial
        ref={shaderRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={{
          uTime: { value: 0 },
        }}
        side={THREE.BackSide}
        depthWrite={false}
      />
    </mesh>
  );
};
