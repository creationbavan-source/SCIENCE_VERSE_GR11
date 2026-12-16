import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { LabViewport } from './WebGLGuard';

const LabChamberCore: React.FC = () => {
  const coreRef = useRef<THREE.Group>(null);
  const ringsRef = useRef<THREE.Group>(null);

  const particles = useMemo(() => {
    const isNarrow = typeof window !== 'undefined' && window.innerWidth < 768;
    const count = isNarrow ? 70 : 140;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.6 + (i % 7) * 0.45;
      const a = (i / count) * Math.PI * 6;
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = ((i % 20) - 10) * 0.28;
      pos[i * 3 + 2] = Math.sin(a) * r;
    }
    return pos;
  }, []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.35;
    }
    if (ringsRef.current) {
      ringsRef.current.rotation.z -= dt * 0.18;
      ringsRef.current.rotation.x += dt * 0.09;
    }
  });

  const vesselAngles = [0, 1, 2, 3, 4, 5].map((i) => (i / 6) * Math.PI * 2);

  return (
    <group position={[0, 0, 0]}>
      {/* Ground laboratory optical platform */}
      <mesh position={[0, -2.05, 0]} receiveShadow>
        <cylinderGeometry args={[3.4, 3.6, 0.18, 48]} />
        <meshStandardMaterial color="#0b1222" roughness={0.35} metalness={0.75} />
      </mesh>
      <mesh position={[0, -1.94, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.5, 2.58, 64]} />
        <meshBasicMaterial color="#10b981" side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, -1.93, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.4, 1.45, 64]} />
        <meshBasicMaterial color="#06b6d4" side={THREE.DoubleSide} />
      </mesh>

      {/* Central holographic vascular stem + cell assembly */}
      <Float speed={1.6} rotationIntensity={0.18} floatIntensity={0.35}>
        <group ref={coreRef} position={[0, 0.1, 0]}>
          {/* Outer epidermis cylinder shell */}
          <mesh>
            <cylinderGeometry args={[1.35, 1.35, 2.2, 32, 1, true]} />
            <meshPhysicalMaterial
              color="#065f46"
              transparent
              opacity={0.32}
              roughness={0.2}
              metalness={0.1}
              side={THREE.DoubleSide}
            />
          </mesh>
          {/* Central pith core */}
          <mesh>
            <cylinderGeometry args={[0.42, 0.42, 2.1, 24]} />
            <meshStandardMaterial color="#34d399" roughness={0.45} metalness={0.15} />
          </mesh>
          {/* 6 Vascular bundles around the ring */}
          {vesselAngles.map((angle, idx) => (
            <group
              key={idx}
              position={[Math.cos(angle) * 0.86, 0, Math.sin(angle) * 0.86]}
              rotation={[0, -angle, 0]}
            >
              <mesh position={[-0.1, 0, 0]}>
                <cylinderGeometry args={[0.11, 0.11, 2.25, 16]} />
                <meshStandardMaterial color="#0ea5e9" roughness={0.25} metalness={0.4} />
              </mesh>
              <mesh position={[0.12, 0, 0]}>
                <cylinderGeometry args={[0.09, 0.09, 2.25, 16]} />
                <meshStandardMaterial color="#a78bfa" roughness={0.35} metalness={0.25} />
              </mesh>
            </group>
          ))}
        </group>
      </Float>

      {/* Orbital laboratory scanner rings */}
      <group ref={ringsRef} position={[0, 0.1, 0]}>
        <mesh rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[2.15, 0.025, 12, 64]} />
          <meshStandardMaterial color="#22d3ee" emissive="#06b6d4" emissiveIntensity={0.6} />
        </mesh>
        <mesh rotation={[-Math.PI / 4, Math.PI / 5, 0]}>
          <torusGeometry args={[2.45, 0.02, 12, 64]} />
          <meshStandardMaterial color="#a855f7" emissive="#7c3aed" emissiveIntensity={0.5} />
        </mesh>
      </group>

      {/* Bio-luminescent ambient particles */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particles, 3]}
          />
        </bufferGeometry>
        <pointsMaterial size={0.055} color="#34d399" transparent opacity={0.75} sizeAttenuation />
      </points>
    </group>
  );
};

export const HeroLabCanvas: React.FC = () => {
  return (
    <LabViewport
      cameraPosition={[0, 1.3, 5.4]}
      fov={44}
      className="w-full h-full rounded-xl"
      fallback2D={
        <div className="relative w-full h-full flex items-center justify-center bg-[#060a14]">
          <img
            src="/src/assets/images/hero_biolab_environment_1797398618738.jpg"
            alt="BIOVERSE 3D Biological Research Laboratory"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050811] via-transparent to-transparent" />
        </div>
      }
    >
      <LabChamberCore />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={(Math.PI * 2) / 3}
      />
    </LabViewport>
  );
};
