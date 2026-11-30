import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import type * as THREE from 'three';
import type { LabId, Language, ThemeMode } from '../../types/wonderlab';
import { LABS } from '../../data/labsData';
import { localize } from '../../i18n/translations';
import { SceneEnvironment } from './SceneEnvironment';
import { Canvas3DErrorBoundary } from './Canvas3DErrorBoundary';

interface ScienceHub3DProps {
  theme: ThemeMode;
  language: Language;
  completedLabIds: LabId[];
  onSelectLab: (labId: LabId) => void;
}

function OrbitRing({ theme }: { theme: ThemeMode }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.z += dt * 0.14;
  });
  return (
    <mesh ref={ref} rotation={[Math.PI / 2, 0, 0]} position={[0, -0.35, 0]}>
      <torusGeometry args={[3.3, 0.04, 16, 80]} />
      <meshStandardMaterial
        color={theme === 'night' ? '#38bdf8' : '#0284c7'}
        emissive={theme === 'night' ? '#0ea5e9' : '#38bdf8'}
        emissiveIntensity={theme === 'night' ? 0.9 : 0.35}
      />
    </mesh>
  );
}

function LabIsland({
  labId,
  position,
  label,
  emoji,
  completed,
  theme,
  onClick,
}: {
  labId: LabId;
  position: [number, number, number];
  label: string;
  emoji: string;
  completed: boolean;
  theme: ThemeMode;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, dt) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += dt * (hovered ? 0.8 : 0.25);
    }
  });

  const baseColor =
    labId === 'water-cycle' ? '#0ea5e9' : labId === 'volcano' ? '#f97316' : '#10b981';

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.55}>
      <group
        position={position}
        scale={hovered ? 1.12 : 1}
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'default';
        }}
      >
        <group ref={groupRef}>
          {/* Floating Island Base */}
          <mesh position={[0, -0.35, 0]}>
            <cylinderGeometry args={[1.15, 0.72, 0.55, 24]} />
            <meshStandardMaterial
              color={theme === 'night' ? '#1e293b' : '#f8fafc'}
              roughness={0.35}
              metalness={0.2}
            />
          </mesh>
          <mesh position={[0, -0.05, 0]}>
            <cylinderGeometry args={[1.18, 1.15, 0.14, 24]} />
            <meshStandardMaterial
              color={baseColor}
              emissive={baseColor}
              emissiveIntensity={hovered ? 0.55 : 0.22}
            />
          </mesh>

          {/* Lab-specific 3D Landmark */}
          {labId === 'water-cycle' && (
            <group>
              <mesh position={[0, 0.2, 0]}>
                <cylinderGeometry args={[0.78, 0.78, 0.32, 24]} />
                <meshStandardMaterial color="#38bdf8" transparent opacity={0.85} roughness={0.1} />
              </mesh>
              <mesh position={[-0.22, 1.05, 0]}>
                <sphereGeometry args={[0.28, 16, 16]} />
                <meshStandardMaterial color="#f8fafc" />
              </mesh>
              <mesh position={[0.12, 1.12, 0.05]}>
                <sphereGeometry args={[0.34, 16, 16]} />
                <meshStandardMaterial color="#f1f5f9" />
              </mesh>
              <mesh position={[0.38, 1.02, -0.05]}>
                <sphereGeometry args={[0.24, 16, 16]} />
                <meshStandardMaterial color="#e2e8f0" />
              </mesh>
            </group>
          )}

          {labId === 'volcano' && (
            <group>
              <mesh position={[0, 0.52, 0]}>
                <coneGeometry args={[0.85, 1.05, 20, 1, true]} />
                <meshStandardMaterial color="#7c2d12" roughness={0.85} />
              </mesh>
              <mesh position={[0, 0.96, 0]}>
                <sphereGeometry args={[0.22, 14, 14]} />
                <meshStandardMaterial color="#fb923c" emissive="#f97316" emissiveIntensity={0.9} />
              </mesh>
              <mesh position={[0.1, 1.25, 0]}>
                <sphereGeometry args={[0.14, 12, 12]} />
                <meshStandardMaterial color="#fdba74" emissive="#ea580c" emissiveIntensity={0.7} />
              </mesh>
            </group>
          )}

          {labId === 'plant-growth' && (
            <group>
              <mesh position={[0, 0.16, 0]}>
                <cylinderGeometry args={[0.58, 0.45, 0.42, 18]} />
                <meshStandardMaterial color="#92400e" roughness={0.8} />
              </mesh>
              <mesh position={[0, 0.65, 0]}>
                <cylinderGeometry args={[0.07, 0.09, 0.72, 12]} />
                <meshStandardMaterial color="#16a34a" />
              </mesh>
              <mesh position={[0.25, 0.88, 0]} rotation={[0, 0, -0.5]}>
                <sphereGeometry args={[0.22, 14, 14]} />
                <meshStandardMaterial color="#22c55e" />
              </mesh>
              <mesh position={[-0.25, 0.82, 0]} rotation={[0, 0, 0.5]}>
                <sphereGeometry args={[0.22, 14, 14]} />
                <meshStandardMaterial color="#4ade80" />
              </mesh>
            </group>
          )}
        </group>

        <Html position={[0, 1.7, 0]} center distanceFactor={9}>
          <button
            type="button"
            onClick={onClick}
            className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-bold shadow-lg transition-transform hover:scale-105 ${
              theme === 'night'
                ? 'bg-slate-900/90 text-white border border-slate-700'
                : 'bg-white/95 text-slate-900 border border-sky-200'
            }`}
          >
            <span className="mr-1">{emoji}</span>
            {label}
            {completed && <span className="ml-1.5 text-emerald-400">✓</span>}
          </button>
        </Html>
      </group>
    </Float>
  );
}

export function ScienceHub3D({
  theme,
  language,
  completedLabIds,
  onSelectLab,
}: ScienceHub3DProps) {
  const positions: Record<LabId, [number, number, number]> = {
    'water-cycle': [-3.0, 0.25, 0.6],
    volcano: [0, 0.55, -2.5],
    'plant-growth': [3.0, 0.25, 0.6],
  };

  return (
    <div className="relative h-[340px] sm:h-[400px] w-full overflow-hidden rounded-3xl border border-slate-200/70 dark:border-slate-700/70 shadow-xl">
      <Canvas3DErrorBoundary
        fallbackEmoji="🌌"
        fallbackTitle="WonderLab 3D Science Universe"
        fallbackSubtitle="Select any laboratory card below to begin your interactive experiment!"
      >
        <Canvas camera={{ position: [0, 4.2, 8.2], fov: 45 }} shadows>
        <SceneEnvironment theme={theme} minDistance={5} maxDistance={12} />

        {/* Central Observatory Core */}
        <group position={[0, -0.45, 0.4]}>
          <mesh>
            <cylinderGeometry args={[1.3, 1.5, 0.35, 32]} />
            <meshStandardMaterial
              color={theme === 'night' ? '#1e293b' : '#ffffff'}
              roughness={0.3}
              metalness={0.3}
            />
          </mesh>
          <mesh position={[0, 0.55, 0]}>
            <octahedronGeometry args={[0.42, 0]} />
            <meshStandardMaterial
              color="#6366f1"
              emissive="#6366f1"
              emissiveIntensity={theme === 'night' ? 0.9 : 0.4}
              roughness={0.15}
            />
          </mesh>
        </group>

        <OrbitRing theme={theme} />

        {LABS.map((lab) => (
          <LabIsland
            key={lab.id}
            labId={lab.id}
            position={positions[lab.id]}
            label={localize(language, lab.shortTitle)}
            emoji={lab.emoji}
            completed={completedLabIds.includes(lab.id)}
            theme={theme}
            onClick={() => onSelectLab(lab.id)}
          />
        ))}
        </Canvas>
      </Canvas3DErrorBoundary>
    </div>
  );
}
