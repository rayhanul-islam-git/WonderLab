import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import type * as THREE from 'three';
import type { ThemeMode } from '../../types/wonderlab';
import type { PlantGrowthParams, PlantGrowthState } from '../../simulations/plantGrowthModel';
import { SceneEnvironment } from './SceneEnvironment';
import { Canvas3DErrorBoundary } from './Canvas3DErrorBoundary';

interface PlantGrowthScene3DProps {
  theme: ThemeMode;
  params: PlantGrowthParams;
  simState: PlantGrowthState;
}

function PlantRig({
  params,
  simState,
  theme,
}: {
  params: PlantGrowthParams;
  simState: PlantGrowthState;
  theme: ThemeMode;
}) {
  const plantRef = useRef<THREE.Group>(null);
  const sunRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (plantRef.current) {
      plantRef.current.rotation.z = Math.sin(t * 1.4) * 0.03;
    }
    if (sunRef.current) {
      sunRef.current.rotation.y += 0.01;
    }
  });

  // Soil color gets richer/darker with water
  const moisture = params.waterAmount / 100;
  const soilR = Math.round(135 - moisture * 65);
  const soilG = Math.round(92 - moisture * 46);
  const soilB = Math.round(58 - moisture * 30);
  const soilColor = `rgb(${soilR}, ${soilG}, ${soilB})`;

  // Leaf color reflects health (vibrant emerald when healthy, yellowish when low light)
  const healthyLeaf = simState.healthScore >= 60 ? '#22c55e' : '#a3e635';
  const stemHeight3D = Math.max(0.05, simState.stemHeight * 2.2);
  const rootDepth3D = simState.rootLength * 0.95;
  const lightRatio = params.lightExposure / 100;

  return (
    <group position={[0, -0.45, 0]}>
      {/* Lab Surface */}
      <mesh position={[0, -1.35, 0]} receiveShadow>
        <cylinderGeometry args={[3.3, 3.5, 0.3, 36]} />
        <meshStandardMaterial color={theme === 'night' ? '#1e293b' : '#e2e8f0'} />
      </mesh>

      {/* Overhead Grow Sun Lamp */}
      <group position={[1.6, 2.55, -0.4]}>
        <mesh ref={sunRef}>
          <sphereGeometry args={[0.38, 20, 20]} />
          <meshStandardMaterial
            color="#fde047"
            emissive="#facc15"
            emissiveIntensity={0.2 + lightRatio * 2.1}
          />
        </mesh>
        <pointLight
          color="#fef08a"
          intensity={lightRatio * 2.5}
          distance={9}
        />
      </group>

      {/* Transparent Glass Planter Pot (so kids can see underground roots!) */}
      <mesh position={[0, -0.5, 0]}>
        <cylinderGeometry args={[1.25, 0.98, 1.4, 28, 1, true]} />
        <meshPhysicalMaterial color="#e0f2fe" transparent opacity={0.22} roughness={0.08} />
      </mesh>

      {/* Semi-transparent Soil Layer */}
      <mesh position={[0, -0.56, 0]}>
        <cylinderGeometry args={[1.16, 0.92, 1.2, 24]} />
        <meshStandardMaterial color={soilColor} transparent opacity={0.68} roughness={0.95} />
      </mesh>

      {/* Seed (Always visible inside clear pot) */}
      <mesh position={[0, -0.18, 0.15]} rotation={[0.2, 0.3, 0.5]}>
        <sphereGeometry args={[0.14, 14, 14]} />
        <meshStandardMaterial color="#d97706" roughness={0.6} />
      </mesh>

      {/* Underground Growing Roots */}
      {simState.germinated && rootDepth3D > 0.05 && (
        <group position={[0, -0.22, 0.15]}>
          {/* Primary Taproot */}
          <mesh position={[0, -rootDepth3D / 2, 0]}>
            <cylinderGeometry args={[0.035, 0.012, rootDepth3D, 8]} />
            <meshStandardMaterial color="#fef3c7" roughness={0.7} />
          </mesh>
          {/* Side Root Branches */}
          {rootDepth3D > 0.25 && (
            <>
              <mesh position={[0.18, -rootDepth3D * 0.45, 0.05]} rotation={[0, 0, -0.65]}>
                <cylinderGeometry args={[0.02, 0.008, rootDepth3D * 0.55, 8]} />
                <meshStandardMaterial color="#fde68a" />
              </mesh>
              <mesh position={[-0.18, -rootDepth3D * 0.55, -0.04]} rotation={[0, 0, 0.65]}>
                <cylinderGeometry args={[0.02, 0.008, rootDepth3D * 0.55, 8]} />
                <meshStandardMaterial color="#fde68a" />
              </mesh>
            </>
          )}
        </group>
      )}

      {/* Above-Ground Stem, Leaves & Mature Flower Bud */}
      {simState.stemHeight > 0.04 && (
        <group ref={plantRef} position={[0, -0.05, 0.15]}>
          {/* Main Stem */}
          <mesh position={[0, stemHeight3D / 2, 0]}>
            <cylinderGeometry args={[0.045, 0.075, stemHeight3D, 12]} />
            <meshStandardMaterial color="#16a34a" roughness={0.5} />
          </mesh>

          {/* Leaves arranged along the stem */}
          {Array.from({ length: simState.leafCount }, (_, i) => {
            const side = i % 2 === 0 ? 1 : -1;
            const yPos = 0.25 + (i / Math.max(1, simState.leafCount)) * (stemHeight3D - 0.22);
            const rotY = (i * Math.PI) / 2.2;
            return (
              <group key={i} position={[0, yPos, 0]} rotation={[0, rotY, 0]}>
                <mesh
                  position={[side * 0.26, 0.05, 0]}
                  rotation={[0, 0, side * -0.45]}
                  scale={[1.45, 0.35, 0.85]}
                >
                  <sphereGeometry args={[0.18, 12, 12]} />
                  <meshStandardMaterial color={healthyLeaf} roughness={0.45} />
                </mesh>
              </group>
            );
          })}

          {/* Mature Plant Blossom */}
          {simState.stage === 'mature' && (
            <group position={[0, stemHeight3D + 0.12, 0]}>
              <mesh>
                <sphereGeometry args={[0.14, 14, 14]} />
                <meshStandardMaterial color="#facc15" emissive="#eab308" emissiveIntensity={0.45} />
              </mesh>
              {[0, 1, 2, 3, 4].map((p) => {
                const a = (p / 5) * Math.PI * 2;
                return (
                  <mesh key={p} position={[Math.cos(a) * 0.18, 0, Math.sin(a) * 0.18]}>
                    <sphereGeometry args={[0.1, 10, 10]} />
                    <meshStandardMaterial color="#f472b6" />
                  </mesh>
                );
              })}
            </group>
          )}
        </group>
      )}
    </group>
  );
}

export function PlantGrowthScene3D({ theme, params, simState }: PlantGrowthScene3DProps) {
  return (
    <div className="relative h-[320px] sm:h-[380px] w-full overflow-hidden rounded-2xl border border-slate-200/80 dark:border-slate-700/80">
      <Canvas3DErrorBoundary
        fallbackEmoji="🌱"
        fallbackTitle={`Plant Growth Model — ${simState.stage.toUpperCase()}`}
        fallbackSubtitle={`Day ${params.growthDay.toFixed(1)} · Leaves: ${simState.leafCount} · Health: ${simState.healthScore}%`}
      >
        <Canvas camera={{ position: [0, 1.5, 5.8], fov: 44 }} shadows>
          <SceneEnvironment theme={theme} minDistance={3.8} maxDistance={9.5} />
          <PlantRig params={params} simState={simState} theme={theme} />
        </Canvas>
      </Canvas3DErrorBoundary>
    </div>
  );
}
