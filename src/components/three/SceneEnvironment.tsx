import { OrbitControls, Stars } from '@react-three/drei';
import type { ThemeMode } from '../../types/wonderlab';

interface SceneEnvironmentProps {
  theme: ThemeMode;
  minDistance?: number;
  maxDistance?: number;
}

export function SceneEnvironment({
  theme,
  minDistance = 4,
  maxDistance = 13,
}: SceneEnvironmentProps) {
  const isNight = theme === 'night';

  return (
    <>
      <color attach="background" args={[isNight ? '#0a1020' : '#dceeff']} />
      <fog attach="fog" args={[isNight ? '#0a1020' : '#dceeff', 14, 30]} />

      <ambientLight intensity={isNight ? 0.55 : 0.9} />
      <hemisphereLight
        args={[isNight ? '#38bdf8' : '#ffffff', isNight ? '#1e1b4b' : '#bae6fd', isNight ? 0.55 : 0.85]}
      />
      <directionalLight
        position={[6, 10, 6]}
        intensity={isNight ? 1.0 : 1.5}
        color={isNight ? '#c7d2fe' : '#fffbeb'}
        castShadow
      />
      <pointLight
        position={[-5, 4, -5]}
        intensity={isNight ? 0.9 : 0.4}
        color={isNight ? '#38bdf8' : '#fde68a'}
      />

      {isNight && (
        <Stars radius={45} depth={35} count={1400} factor={3.2} saturation={0.3} fade speed={0.8} />
      )}

      <OrbitControls
        enablePan={false}
        minDistance={minDistance}
        maxDistance={maxDistance}
        maxPolarAngle={Math.PI / 2 - 0.06}
        minPolarAngle={0.25}
      />
    </>
  );
}
