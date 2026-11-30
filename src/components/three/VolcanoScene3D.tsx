import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import type * as THREE from 'three';
import type { ThemeMode } from '../../types/wonderlab';
import type { VolcanoParams, VolcanoState } from '../../simulations/volcanoModel';
import { SceneEnvironment } from './SceneEnvironment';
import { Canvas3DErrorBoundary } from './Canvas3DErrorBoundary';

interface VolcanoScene3DProps {
  theme: ThemeMode;
  params: VolcanoParams;
  simState: VolcanoState;
}

function FoamBubbles({
  eruptionHeight,
  bubbleIntensity,
  ventRadius,
}: {
  eruptionHeight: number;
  bubbleIntensity: number;
  ventRadius: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const seeds = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => ({
        angle: (i / 26) * Math.PI * 2,
        radial: 0.2 + (i % 5) * 0.16,
        offset: (i / 26) * 2.2,
        baseSize: 0.08 + (i % 4) * 0.04,
      })),
    []
  );

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.children.forEach((child, idx) => {
      const s = seeds[idx];
      const active = bubbleIntensity > 0.05 || eruptionHeight > 0.05;
      child.visible = active;
      if (!active) return;

      const phase = (t * (1.2 + bubbleIntensity * 2.2) + s.offset) % 1;
      const y = 0.85 + Math.sin(phase * Math.PI) * (0.45 + eruptionHeight * 0.82);
      const spread = ventRadius * s.radial + phase * (0.45 + eruptionHeight * 0.35);
      child.position.set(
        Math.cos(s.angle + t * 0.4) * spread,
        y,
        Math.sin(s.angle + t * 0.4) * spread
      );
      const scale = s.baseSize * (0.7 + bubbleIntensity * 1.1);
      child.scale.setScalar(scale);
    });
  });

  return (
    <group ref={groupRef}>
      {seeds.map((_, i) => (
        <mesh key={i}>
          <sphereGeometry args={[1, 10, 10]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? '#fb923c' : '#fde047'}
            emissive="#f97316"
            emissiveIntensity={0.65}
            roughness={0.3}
          />
        </mesh>
      ))}
    </group>
  );
}

function VolcanoRig({
  params,
  simState,
  theme,
}: {
  params: VolcanoParams;
  simState: VolcanoState;
  theme: ThemeMode;
}) {
  const ventRadius = 0.22 + params.ventOpening * 0.35;
  const slopeRad = (params.coneSlopeDeg * Math.PI) / 180;
  const coneHeight = 1.95;
  const baseRadius = Math.min(2.6, Math.max(1.3, ventRadius + coneHeight / Math.tan(slopeRad)));

  const flowStreams = [0, 1.3, 2.5, 3.8, 5.1];

  return (
    <group position={[0, -0.75, 0]}>
      {/* Safety Lab Tray */}
      <mesh position={[0, -0.15, 0]} receiveShadow>
        <cylinderGeometry args={[3.15, 3.0, 0.28, 36]} />
        <meshStandardMaterial color={theme === 'night' ? '#1e293b' : '#cbd5e1'} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.0, 0]}>
        <cylinderGeometry args={[2.9, 2.9, 0.05, 36]} />
        <meshStandardMaterial color={theme === 'night' ? '#0f172a' : '#e2e8f0'} />
      </mesh>

      {/* Sculpted Volcano Cone (Frustum with dynamic vent & slope!) */}
      <mesh position={[0, coneHeight / 2, 0]} castShadow>
        <cylinderGeometry args={[ventRadius, baseRadius, coneHeight, 28]} />
        <meshStandardMaterial color="#7c2d12" roughness={0.88} />
      </mesh>

      {/* Crater Rim Glow */}
      <mesh position={[0, coneHeight + 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[ventRadius * 0.95, 0.08, 12, 24]} />
        <meshStandardMaterial color="#431407" roughness={0.9} />
      </mesh>

      {/* Expanding Crater Foam Dome */}
      {(simState.foamExpansion > 0.03 || simState.bubbleIntensity > 0.03) && (
        <mesh
          position={[0, coneHeight - 0.05 + simState.eruptionHeight * 0.12, 0]}
          scale={[
            ventRadius * (0.95 + simState.foamExpansion * 0.65),
            0.25 + simState.eruptionHeight * 0.32,
            ventRadius * (0.95 + simState.foamExpansion * 0.65),
          ]}
        >
          <sphereGeometry args={[1, 18, 18]} />
          <meshStandardMaterial
            color="#fb923c"
            emissive="#ea580c"
            emissiveIntensity={0.55 + simState.bubbleIntensity * 0.6}
            roughness={0.35}
          />
        </mesh>
      )}

      {/* Flowing Foam Streams Down the Cone */}
      {simState.flowDistance > 0.05 &&
        flowStreams.map((angle, idx) => {
          const frac = simState.flowDistance;
          const rMid = ventRadius + (baseRadius - ventRadius) * (frac * 0.52);
          const yMid = coneHeight * (1 - frac * 0.48);
          return (
            <mesh
              key={idx}
              position={[Math.cos(angle) * rMid, yMid, Math.sin(angle) * rMid]}
              scale={[0.2 + frac * 0.22, 0.14 + frac * 0.25, 0.2 + frac * 0.22]}
            >
              <sphereGeometry args={[1, 12, 12]} />
              <meshStandardMaterial
                color="#f97316"
                emissive="#ea580c"
                emissiveIntensity={0.45}
                roughness={0.4}
              />
            </mesh>
          );
        })}

      {/* Settled Foam Puddle on Tray */}
      {simState.flowDistance > 0.4 && (
        <mesh position={[0, 0.05, 0]}>
          <cylinderGeometry
            args={[
              baseRadius + simState.flowDistance * 0.45,
              baseRadius + simState.flowDistance * 0.5,
              0.08,
              28,
            ]}
          />
          <meshStandardMaterial color="#fb923c" transparent opacity={0.85} roughness={0.4} />
        </mesh>
      )}

      {/* Rising CO2 Foam Bubbles */}
      <FoamBubbles
        eruptionHeight={simState.eruptionHeight}
        bubbleIntensity={simState.bubbleIntensity}
        ventRadius={ventRadius}
      />
    </group>
  );
}

export function VolcanoScene3D({ theme, params, simState }: VolcanoScene3DProps) {
  return (
    <div className="relative h-[320px] sm:h-[380px] w-full overflow-hidden rounded-2xl border border-slate-200/80 dark:border-slate-700/80">
      <Canvas3DErrorBoundary
        fallbackEmoji="🌋"
        fallbackTitle={`Volcano Model — ${simState.stage.toUpperCase()}`}
        fallbackSubtitle={`CO₂ Gas: ${Math.round(simState.gasRate * 100)}% · Plume: ${simState.eruptionHeight.toFixed(1)}m`}
      >
        <Canvas camera={{ position: [0, 2.3, 6.4], fov: 44 }} shadows>
          <SceneEnvironment theme={theme} minDistance={4.2} maxDistance={10} />
          <VolcanoRig params={params} simState={simState} theme={theme} />
        </Canvas>
      </Canvas3DErrorBoundary>
    </div>
  );
}
