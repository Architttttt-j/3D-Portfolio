import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const Snowfall = () => {
  const pointsRef = useRef();
  const positionsRef = useRef();

  // Create snowflake particles
  const { positions } = useMemo(() => {
    const particleCount = 1000;
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 100; // x
      positions[i * 3 + 1] = Math.random() * 100; // y (0 to 100)
      positions[i * 3 + 2] = (Math.random() - 0.5) * 100; // z
    }

    return { positions };
  }, []);

  positionsRef.current = positions;

  // Animate snowfall
  useFrame(() => {
    if (pointsRef.current && positionsRef.current) {
      const positions = positionsRef.current;

      for (let i = 0; i < positions.length; i += 3) {
        // Make snow fall down
        positions[i + 1] -= 0.15;

        // Reset position when snow reaches bottom
        if (positions[i + 1] < -10) {
          positions[i + 1] = 100;
        }

        // Add gentle horizontal drift
        positions[i] += Math.sin(positions[i + 1] * 0.1) * 0.02;
      }

      pointsRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.5}
        color="#ffffff"
        transparent
        opacity={0.8}
        sizeAttenuation={true}
      />
    </points>
  );
};

export default Snowfall;
