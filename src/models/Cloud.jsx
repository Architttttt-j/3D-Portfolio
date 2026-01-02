import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere } from '@react-three/drei';

const Cloud = ({ position = [0, 0, 0], scale = 1, isRotating = false, rotationSpeed = 0 }) => {
  const cloudRef = useRef();

  // Gentle floating animation and rotation
  useFrame(({ clock }) => {
    if (cloudRef.current) {
      cloudRef.current.position.y += Math.sin(clock.elapsedTime * 0.5) * 0.005;
      
      // Rotate cloud with island
      if (isRotating) {
        cloudRef.current.rotation.y += rotationSpeed;
      }
    }
  });

  // Create cloud from multiple spheres
  const cloudParts = [
    { position: [-2, 0, 0], scale: 1.2 },
    { position: [-0.5, 0.5, 0], scale: 1.25 },
    { position: [1, 0, 0], scale: 1.25 },
    { position: [2.5, 0.5, 0], scale: 1 },
    { position : [4.5,0,-1] , scale : 1} , 
    {position : [-3,0,-1] , scale : 1.25} , 
    {position : [-3.5,0,-1] , scale : 1.35} , 
    {position : [5.5,0.56,-1.6] , scale : 1} ,
    {position : [6,0.6,-2] , scale : 1.2} ,
    {position : [6.5,0.8,-2.5] , scale : 1.5} ,
    {position : [7.5,1.5,-4] , scale : 1.75},
    {position : [-5,1,-2] , scale : 1.5} ,
    {position : [-6,2,-3] , scale : 1.25} , 
    {position : [-5.5,2.5,-3.5] , scale : 1},
    {position : [6,3.05,-4.5] , scale : 1.5}

  ];

  return (
    <group ref={cloudRef} position={position} scale={scale}>
      {cloudParts.map((part, index) => (
        <Sphere
          key={index}
          args={[1, 8, 8]}
          position={part.position}
          scale={part.scale}
        >
          <meshStandardMaterial
            color="#ffffff"
            transparent
            opacity={1}
            emissive="#ffffff"
            emissiveIntensity={0.3}
          />
        </Sphere>
      ))}
    </group>
  );
};

export default Cloud;
