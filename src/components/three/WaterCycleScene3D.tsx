import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import type * as THREE from 'three';
import type { ThemeMode } from '../../types/wonderlab';
import type { WaterCycleParams, WaterCycleState } from '../../simulations/waterCycleModel';
import { SceneEnvironment } from './SceneEnvironment';
import { Canvas3DErrorBoundary } from './Canvas3DErrorBoundary';

interface WaterCycleScene3DProps {
  theme: ThemeMode;
  params: WaterCycleParams;
  simState: WaterCycleState;
}

function SteamParticles({ rate }: { rate: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const seeds = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        x: Math.sin(i * 1.9) * 1.25,
        z: Math.cos(i * 2.3) * 0.95,
        offset: (i / 18) * 3,
        size: 0.08 + (i % 3) * 0.03,
      })),
    []
  );

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.children.forEach((child, idx) => {
      const s = seeds[idx];
      const cycle = ((t * (0.55 + rate * 1.1) + s.offset) % 2.6);
      child.position.set(
        s.x + Math.sin(t * 2 + idx) * 0.12,
        -0.4 + cycle,
        s.z
      );
      const scale = rate > 0.05 ? s.size * (0.6 + rate * 1.4) : 0.001;
      child.scale.setScalar(scale);
    });
  });

  return (
    <group ref={groupRef}>
      {seeds.map((_, i) => (
        <mesh key={i}>
          <sphereGeometry args={[1, 10, 10]} />
          <meshStandardMaterial color="#e0f2fe" transparent opacity={0.55} />
        </mesh>
      ))}
    </group>
  );
}

function RainDrops({ rate }: { rate: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const drops = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        x: Math.sin(i * 3.1) * 1.3,
        z: Math.cos(i * 2.7) * 0.9,
        offset: (i / 28) * 2.5,
      })),
    []
  );

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.children.forEach((child, idx) => {
      const d = drops[idx];
      const fall = (t * (2.2 + rate * 2.4) + d.offset) % 2.4;
      child.position.set(d.x, 1.95 - fall, d.z);
      child.visible = rate > 0.1;
    });
  });

  return (
    <group ref={groupRef}>
      {drops.map((_, i) => (
        <mesh key={i}>
          <capsuleGeometry args={[0.032, 0.12, 4, 8]} />
          <meshStandardMaterial color="#38bdf8" emissive="#0ea5e9" emissiveIntensity={0.45} />
        </mesh>
      ))}
    </group>
  );
}

function WaterTankRig({
  params,
  simState,
  theme,
}: {
  params: WaterCycleParams;
  simState: WaterCycleState;
  theme: ThemeMode;
}) {
  const cloudRef = useRef<THREE.Group>(null);
  const waterMeshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (cloudRef.current) {
      cloudRef.current.position.x = Math.sin(t * 0.7) * 0.18;
    }
    if (waterMeshRef.current) {
      waterMeshRef.current.position.y = -1.2 + Math.max(0.05, (simState.waterLevel / 100) * 1.05) / 2 + Math.sin(t * 2.5) * 0.015;
    }
  });

  const heatRatio = params.heatingIntensity / 100;
  const coolRatio = params.coolingIntensity / 100;
  const waterHeight = Math.max(0.05, (simState.waterLevel / 100) * 1.05);
  const cloudScale = 0.25 + (simState.cloudDensity / 100) * 0.95;
  const cloudDarkness = Math.round(248 - (simState.dropletAccumulation / 100) * 115);
  const cloudColor = `rgb(${cloudDarkness}, ${Math.min(255, cloudDarkness + 6)}, ${Math.min(255, cloudDarkness + 15)})`;

  return (
    <group position={[0, -0.1, 0]}>
      {/* Lab Table */}
      <mesh position={[0, -1.75, 0]} receiveShadow>
        <cylinderGeometry args={[3.4, 3.6, 0.35, 36]} />
        <meshStandardMaterial color={theme === 'night' ? '#1e293b' : '#e2e8f0'} roughness={0.6} />
      </mesh>

      {/* Heating Burner Plate under Tank */}
      <mesh position={[0, -1.42, 0]}>
        <cylinderGeometry args={[1.95, 2.05, 0.28, 32]} />
        <meshStandardMaterial color="#334155" metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[0, -1.27, 0]}>
        <cylinderGeometry args={[1.65, 1.65, 0.05, 32]} />
        <meshStandardMaterial
          color={heatRatio > 0.15 ? '#f97316' : '#475569'}
          emissive="#ef4444"
          emissiveIntensity={heatRatio * 1.8}
        />
      </mesh>

      {/* Transparent Glass Tank Walls */}
      <mesh position={[0, 0.35, 0]}>
        <cylinderGeometry args={[1.85, 1.85, 3.1, 32, 1, true]} />
        <meshPhysicalMaterial
          color="#bae6fd"
          transparent
          opacity={0.18}
          roughness={0.08}
          metalness={0.05}
        />
      </mesh>

      {/* Liquid Water Volume */}
      {simState.waterLevel > 0.5 && (
        <mesh ref={waterMeshRef} position={[0, -1.2 + waterHeight / 2, 0]}>
          <cylinderGeometry args={[1.76, 1.76, waterHeight, 32]} />
          <meshStandardMaterial
            color="#0ea5e9"
            emissive="#0284c7"
            emissiveIntensity={0.2 + heatRatio * 0.25}
            transparent
            opacity={0.82}
            roughness={0.12}
          />
        </mesh>
      )}

      {/* Overhead Cooling Condenser Lid */}
      <mesh position={[0, 2.1, 0]}>
        <cylinderGeometry args={[1.95, 1.95, 0.22, 32]} />
        <meshStandardMaterial
          color={coolRatio > 0.2 ? '#67e8f9' : '#94a3b8'}
          emissive="#06b6d4"
          emissiveIntensity={coolRatio * 0.9}
          roughness={0.25}
        />
      </mesh>

      {/* Dynamic 3D Cloud Formation */}
      {simState.cloudDensity > 5 && (
        <group ref={cloudRef} position={[0, 1.55, 0]} scale={[cloudScale, cloudScale * 0.72, cloudScale]}>
          <mesh position={[-0.65, 0, 0]}>
            <sphereGeometry args={[0.55, 18, 18]} />
            <meshStandardMaterial color={cloudColor} roughness={0.9} />
          </mesh>
          <mesh position={[0, 0.16, 0.1]}>
            <sphereGeometry args={[0.72, 18, 18]} />
            <meshStandardMaterial color={cloudColor} roughness={0.9} />
          </mesh>
          <mesh position={[0.68, 0.02, -0.05]}>
            <sphereGeometry args={[0.56, 18, 18]} />
            <meshStandardMaterial color={cloudColor} roughness={0.9} />
          </mesh>
          <mesh position={[0.1, -0.04, -0.45]}>
            <sphereGeometry args={[0.52, 18, 18]} />
            <meshStandardMaterial color={cloudColor} roughness={0.9} />
          </mesh>
        </group>
      )}

      {/* Rising Vapor & Falling Rain */}
      <SteamParticles rate={simState.evaporationRate} />
      <RainDrops rate={simState.precipitationRate} />
    </group>
  );
}

export function WaterCycleScene3D({ theme, params, simState }: WaterCycleScene3DProps) {
  return (
    <div className="relative h-[320px] sm:h-[380px] w-full overflow-hidden rounded-2xl border border-slate-200/80 dark:border-slate-700/80">
      <Canvas3DErrorBoundary
        fallbackEmoji="💧"
        fallbackTitle={`Water Cycle Model — ${simState.phase.toUpperCase()}`}
        fallbackSubtitle={`Temp: ${Math.round(simState.waterTempC)}°C · Vapor: ${Math.round(simState.vaporLevel)}% · Cloud: ${Math.round(simState.cloudDensity)}%`}
      >
        <Canvas camera={{ position: [0, 1.8, 6.2], fov: 44 }} shadows>
          <SceneEnvironment theme={theme} minDistance={4.2} maxDistance={10} />
          <WaterTankRig params={params} simState={simState} theme={theme} />
        </Canvas>
      </Canvas3DErrorBoundary>
    </div>
  );
}
