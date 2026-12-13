import { Canvas, useThree } from "@react-three/fiber";
import { useCallback, useEffect, useRef } from "react";
import type { MutableRefObject } from "react";
import type { Camera, Group, PointLight } from "three";

type SceneApi = {
  camera: Camera;
  compositions: Group[];
  invalidate: () => void;
  keyLight: PointLight;
};

function Composition({
  index,
  register,
}: {
  index: number;
  register: (index: number, group: Group | null) => void;
}) {
  const ref = useRef<Group>(null);

  useEffect(() => {
    register(index, ref.current);
    return () => register(index, null);
  }, [index, register]);

  return (
    <group ref={ref} scale={index === 0 ? 1 : 0.001}>
      {index === 0 && (
        <>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[2.8, 3.55, 0.14]} />
            <meshStandardMaterial color="#D8D6C9" roughness={0.78} />
          </mesh>
          <mesh position={[0, 1.25, 0.09]}>
            <boxGeometry args={[2.15, 0.16, 0.035]} />
            <meshStandardMaterial color="#89998D" roughness={0.65} />
          </mesh>
          <mesh position={[-0.3, 0.65, 0.1]}>
            <boxGeometry args={[1.45, 0.52, 0.035]} />
            <meshStandardMaterial color="#B77C5A" roughness={0.62} />
          </mesh>
          <mesh position={[0.42, -0.3, 0.1]}>
            <boxGeometry args={[1.65, 0.08, 0.035]} />
            <meshStandardMaterial color="#536057" roughness={0.74} />
          </mesh>
          <mesh position={[-0.1, -0.82, 0.1]}>
            <boxGeometry args={[2.1, 0.07, 0.035]} />
            <meshStandardMaterial color="#89998D" roughness={0.75} />
          </mesh>
          <mesh position={[0, -2.02, -0.13]}>
            <boxGeometry args={[3.5, 0.12, 0.12]} />
            <meshStandardMaterial color="#B77C5A" metalness={0.46} roughness={0.38} />
          </mesh>
        </>
      )}
      {index === 1 && (
        <group rotation={[0.05, -0.24, 0]}>
          <mesh position={[0, -0.28, 0]}>
            <boxGeometry args={[2.25, 2.2, 1.05]} />
            <meshStandardMaterial color="#B77C5A" roughness={0.48} metalness={0.24} />
          </mesh>
          <mesh position={[0, 0.78, 0]}>
            <torusGeometry args={[0.62, 0.085, 12, 48, Math.PI]} />
            <meshStandardMaterial color="#F2F0E8" metalness={0.34} roughness={0.38} />
          </mesh>
          <mesh position={[0.62, -0.4, 0.55]}>
            <boxGeometry args={[0.68, 0.72, 0.08]} />
            <meshStandardMaterial color="#89998D" roughness={0.55} />
          </mesh>
          <mesh position={[-1.42, -0.28, 0]}>
            <boxGeometry args={[0.08, 2.4, 0.1]} />
            <meshStandardMaterial color="#89998D" metalness={0.48} />
          </mesh>
          <mesh position={[1.42, -0.28, 0]}>
            <boxGeometry args={[0.08, 2.4, 0.1]} />
            <meshStandardMaterial color="#89998D" metalness={0.48} />
          </mesh>
        </group>
      )}
      {index === 2 && (
        <group rotation={[0.32, 0.45, -0.18]}>
          <mesh>
            <boxGeometry args={[1.75, 1.75, 1.75]} />
            <meshStandardMaterial color="#89998D" roughness={0.38} metalness={0.27} />
          </mesh>
          <mesh position={[1.02, 0.6, 0.25]} rotation={[0.22, 0.32, 0.1]}>
            <boxGeometry args={[0.82, 0.82, 0.82]} />
            <meshStandardMaterial color="#B77C5A" roughness={0.4} metalness={0.26} />
          </mesh>
          <mesh position={[-0.95, -0.74, -0.24]} rotation={[-0.16, -0.3, -0.12]}>
            <boxGeometry args={[0.68, 0.68, 0.68]} />
            <meshStandardMaterial color="#F2F0E8" roughness={0.64} metalness={0.12} />
          </mesh>
          <mesh rotation={[0.7, 0.15, 0]}>
            <torusGeometry args={[1.8, 0.028, 8, 80]} />
            <meshStandardMaterial color="#B77C5A" metalness={0.55} roughness={0.35} />
          </mesh>
        </group>
      )}
      {index === 3 && (
        <group rotation={[0.12, 0.2, 0]}>
          <mesh position={[0, -0.05, 0]}>
            <cylinderGeometry args={[1.12, 1.28, 2.55, 8]} />
            <meshStandardMaterial color="#D8D6C9" roughness={0.72} />
          </mesh>
          <mesh position={[0, 1.25, 0]}>
            <torusGeometry args={[0.68, 0.18, 18, 48]} />
            <meshStandardMaterial color="#89998D" roughness={0.46} metalness={0.16} />
          </mesh>
          <mesh position={[0, 0.05, 0.94]}>
            <boxGeometry args={[1.3, 0.1, 0.06]} />
            <meshStandardMaterial color="#B77C5A" metalness={0.34} roughness={0.42} />
          </mesh>
          <mesh position={[0, -0.42, 0.96]}>
            <boxGeometry args={[1.68, 0.07, 0.06]} />
            <meshStandardMaterial color="#89998D" roughness={0.64} />
          </mesh>
          <mesh position={[0, -0.87, 0.96]}>
            <boxGeometry args={[1.42, 0.07, 0.06]} />
            <meshStandardMaterial color="#89998D" roughness={0.64} />
          </mesh>
        </group>
      )}
      {index === 4 && (
        <group rotation={[0.1, -0.2, 0]}>
          {[-1.18, -0.4, 0.38, 1.16].map((x, barIndex) => (
            <mesh key={x} position={[x, (barIndex + 1) * 0.34 - 1.4, 0]}>
              <boxGeometry args={[0.48, (barIndex + 1) * 0.68, 0.38]} />
              <meshStandardMaterial
                color={barIndex === 3 ? "#B77C5A" : "#89998D"}
                roughness={0.5}
                metalness={0.18}
              />
            </mesh>
          ))}
          <mesh position={[0.18, 0.28, 0.32]} rotation={[0, 0, -0.54]}>
            <torusGeometry args={[0.82, 0.065, 12, 48, Math.PI * 1.6]} />
            <meshStandardMaterial color="#F2F0E8" metalness={0.34} roughness={0.38} />
          </mesh>
          <mesh position={[0.91, -0.32, 0.34]} rotation={[0, 0, -0.7]}>
            <boxGeometry args={[0.13, 0.9, 0.13]} />
            <meshStandardMaterial color="#F2F0E8" metalness={0.34} roughness={0.38} />
          </mesh>
          <mesh position={[0, -1.7, 0]}>
            <boxGeometry args={[3.5, 0.1, 0.85]} />
            <meshStandardMaterial color="#B77C5A" metalness={0.42} roughness={0.4} />
          </mesh>
        </group>
      )}
    </group>
  );
}

function SceneRegistry({
  register,
  compositions,
  onReady,
  keyLight,
}: {
  register: (index: number, group: Group | null) => void;
  compositions: MutableRefObject<Group[]>;
  onReady: (api: SceneApi) => void;
  keyLight: MutableRefObject<PointLight | null>;
}) {
  const { camera, invalidate } = useThree();

  useEffect(() => {
    const light = keyLight.current;
    if (light && compositions.current.length === 5 && compositions.current.every(Boolean)) {
      onReady({ camera, compositions: compositions.current, invalidate, keyLight: light });
    }
  }, [camera, compositions, invalidate, keyLight, onReady]);

  return null;
}

export default function ServicesCanvas({ onReady }: { onReady: (api: SceneApi) => void }) {
  const compositions = useRef<Group[]>([]);
  const keyLight = useRef<PointLight | null>(null);
  const register = useCallback((index: number, group: Group | null) => {
    if (group) compositions.current[index] = group;
    else delete compositions.current[index];
  }, []);

  return (
    <Canvas
      camera={{ position: [0, 0, 4.5], fov: 50, near: 0.1, far: 40 }}
      dpr={[1, 1.25]}
      gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
      frameloop="demand"
      aria-hidden="true"
    >
      <ambientLight intensity={1.2} />
      <directionalLight position={[-3, 5, 5]} intensity={1.7} color="#F2F0E8" />
      <pointLight
        ref={keyLight}
        position={[3.2, 2.8, 3.6]}
        intensity={23}
        distance={12}
        color="#B77C5A"
      />
      <pointLight position={[-3, -1, 1]} intensity={8} distance={10} color="#89998D" />
      {Array.from({ length: 5 }, (_, index) => (
        <Composition key={index} index={index} register={register} />
      ))}
      <SceneRegistry
        register={register}
        compositions={compositions}
        keyLight={keyLight}
        onReady={onReady}
      />
    </Canvas>
  );
}
