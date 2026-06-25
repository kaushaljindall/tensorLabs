import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Edges, Float, Sparkles, OrbitControls } from '@react-three/drei';

const HyperCube = () => {
  const meshRef = useRef();

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.2;
      meshRef.current.rotation.y += delta * 0.3;
    }
  });

  return (
    <group ref={meshRef}>
      <mesh>
        <boxGeometry args={[2, 2, 2]} />
        <meshBasicMaterial color="#050505" transparent opacity={0.8} />
        <Edges
          linewidth={2}
          threshold={15}
          color="#dafffb"
        />
      </mesh>
      {/* Inner cube to look like multidimensional tensor */}
      <mesh scale={0.5}>
        <boxGeometry args={[2, 2, 2]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.5} />
        <Edges
          linewidth={1}
          threshold={15}
          color="#a0f0e0"
        />
      </mesh>
      <Sparkles count={100} scale={4} size={3} speed={0.4} opacity={0.6} color="#dafffb" />
    </group>
  );
};

export default function TensorCube() {
  return (
    <div className="tensor-cube-container">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <OrbitControls enableZoom={false} enablePan={false} />
        <Float speed={2} rotationIntensity={1} floatIntensity={2}>
          <HyperCube />
        </Float>
      </Canvas>
    </div>
  );
}
