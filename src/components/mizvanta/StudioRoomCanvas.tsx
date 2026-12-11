import { Environment, Lightformer } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";

type Vector3Tuple = [number, number, number];
type ProgressRef = { current: number };

type StudioRoomCanvasProps = {
  progress: ProgressRef;
  onReady: () => void;
};

type BoxProps = {
  position: Vector3Tuple;
  size: Vector3Tuple;
  color: string;
  roughness?: number;
  metalness?: number;
  emissive?: string;
  emissiveIntensity?: number;
};

const cameraPath: readonly Vector3Tuple[] = [
  [0, 1.65, 8.3],
  [0, 1.65, 3.2],
  [-0.8, 1.7, -2.2],
  [0.8, 1.7, -7.3],
  [0, 1.8, -12.4],
];

const lookPath: readonly Vector3Tuple[] = [
  [0, 1.8, -1.6],
  [0, 1.65, -3.4],
  [0.2, 1.65, -6.2],
  [0, 1.65, -10.2],
  [0, 1.7, -17.3],
];

const workstations: readonly { x: number; z: number }[] = [
  { x: -4.7, z: -5.3 },
  { x: 4.7, z: -6.9 },
  { x: -4.7, z: -9.1 },
  { x: 4.7, z: -10.7 },
];

function Box({
  position,
  size,
  color,
  roughness = 0.78,
  metalness = 0.04,
  emissive,
  emissiveIntensity = 0,
}: BoxProps) {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshStandardMaterial
        color={color}
        roughness={roughness}
        metalness={metalness}
        emissive={emissive ?? "#000000"}
        emissiveIntensity={emissiveIntensity}
      />
    </mesh>
  );
}

function CameraTravel({ progress }: { progress: ProgressRef }) {
  useFrame(({ camera }) => {
    const position = Math.min(progress.current, 1) * (cameraPath.length - 1);
    const segment = Math.min(Math.floor(position), cameraPath.length - 2);
    const blend = position - segment;
    const start = cameraPath[segment] ?? cameraPath[0]!;
    const end = cameraPath[segment + 1] ?? cameraPath[1]!;
    const lookStart = lookPath[segment] ?? lookPath[0]!;
    const lookEnd = lookPath[segment + 1] ?? lookPath[1]!;

    camera.position.set(
      start[0] + (end[0] - start[0]) * blend,
      start[1] + (end[1] - start[1]) * blend,
      start[2] + (end[2] - start[2]) * blend,
    );
    camera.lookAt(
      lookStart[0] + (lookEnd[0] - lookStart[0]) * blend,
      lookStart[1] + (lookEnd[1] - lookStart[1]) * blend,
      lookStart[2] + (lookEnd[2] - lookStart[2]) * blend,
    );
  });

  return null;
}

function Workstation({ x, z }: { x: number; z: number }) {
  return (
    <group position={[x, 0, z]}>
      <Box position={[0, 1, 0]} size={[2.45, 0.12, 1.05]} color="#5D6860" metalness={0.28} />
      <Box position={[-1.05, 0.48, -0.37]} size={[0.08, 0.92, 0.08]} color="#38433D" metalness={0.46} />
      <Box position={[1.05, 0.48, -0.37]} size={[0.08, 0.92, 0.08]} color="#38433D" metalness={0.46} />
      <Box position={[-1.05, 0.48, 0.37]} size={[0.08, 0.92, 0.08]} color="#38433D" metalness={0.46} />
      <Box position={[1.05, 0.48, 0.37]} size={[0.08, 0.92, 0.08]} color="#38433D" metalness={0.46} />
      <Box position={[0, 1.48, -0.31]} size={[0.11, 0.82, 0.1]} color="#6A746B" metalness={0.36} />
      <Box position={[0, 2, -0.27]} size={[1.52, 0.96, 0.12]} color="#17221E" roughness={0.36} />
      <Box position={[-0.24, 2.13, -0.19]} size={[0.83, 0.07, 0.02]} color="#89998D" emissive="#89998D" emissiveIntensity={0.24} />
      <Box position={[-0.31, 1.96, -0.19]} size={[0.68, 0.035, 0.02]} color="#F2F0E8" emissive="#F2F0E8" emissiveIntensity={0.08} />
      <Box position={[0.3, 1.75, -0.19]} size={[0.43, 0.23, 0.025]} color="#B77C5A" roughness={0.58} />
      <Box position={[-0.3, 1.26, 0.12]} size={[0.52, 0.035, 0.32]} color="#222D27" metalness={0.35} />
    </group>
  );
}

function RoomArchitecture() {
  return (
    <>
      <Box position={[0, -0.18, -3.4]} size={[14, 0.36, 25.8]} color="#26302B" roughness={0.92} />
      <Box position={[-7, 2.8, -3.4]} size={[0.2, 5.6, 25.8]} color="#26312C" />
      <Box position={[7, 2.8, -3.4]} size={[0.2, 5.6, 25.8]} color="#26312C" />
      <Box position={[0, 5.7, -3.4]} size={[14, 0.16, 25.8]} color="#1A2420" />

      {[-14, -10, -6, -2, 2, 6].map((z) => (
        <Box key={z} position={[0, 5.55, z]} size={[13.3, 0.09, 0.12]} color="#4D5A51" metalness={0.32} />
      ))}

      <Box position={[0, 0.025, -3.5]} size={[0.025, 0.02, 23.8]} color="#B77C5A" metalness={0.54} />
      <Box position={[-0.42, 0.026, -3.5]} size={[0.012, 0.02, 23.8]} color="#89998D" metalness={0.32} />

      <Box position={[-3.9, 2.45, -1.1]} size={[2.65, 2.3, 0.12]} color="#D6D5C9" roughness={0.84} />
      <Box position={[-3.9, 2.45, -1]} size={[1.55, 0.055, 0.025]} color="#89998D" />
      <Box position={[-4.18, 2.02, -1]} size={[0.88, 0.07, 0.025]} color="#B77C5A" />
      <Box position={[-3.68, 1.61, -1]} size={[1.28, 0.045, 0.025]} color="#89998D" />

      <Box position={[3.9, 2.45, -1.1]} size={[2.65, 2.3, 0.12]} color="#333E37" metalness={0.16} />
      <Box position={[3.9, 2.47, -1]} size={[1.78, 0.07, 0.025]} color="#F2F0E8" />
      <Box position={[3.48, 1.98, -1]} size={[0.82, 0.28, 0.025]} color="#89998D" />
      <Box position={[4.28, 1.98, -1]} size={[0.72, 0.28, 0.025]} color="#B77C5A" />

      {workstations.map(({ x, z }) => (
        <Workstation key={`${x}-${z}`} x={x} z={z} />
      ))}

      <Box position={[0, 2.95, -12.55]} size={[11.2, 3.85, 0.16]} color="#303A34" metalness={0.2} />
      <Box position={[-3.47, 2.88, -12.43]} size={[2.72, 2.72, 0.12]} color="#B77C5A" roughness={0.54} />
      <Box position={[-3.47, 2.88, -12.34]} size={[2.34, 2.34, 0.05]} color="#3D342D" />
      <Box position={[-3.47, 2.88, -12.28]} size={[0.95, 1.36, 0.04]} color="#89998D" roughness={0.52} />
      <Box position={[0, 2.88, -12.43]} size={[2.72, 2.72, 0.12]} color="#D7D4C9" roughness={0.86} />
      <Box position={[0, 2.88, -12.34]} size={[2.34, 2.34, 0.05]} color="#F2F0E8" />
      <Box position={[0, 3.31, -12.28]} size={[1.72, 0.085, 0.035]} color="#25312B" />
      <Box position={[0, 2.87, -12.28]} size={[1.42, 0.52, 0.035]} color="#89998D" />
      <Box position={[0, 2.31, -12.28]} size={[1.02, 0.07, 0.035]} color="#B77C5A" />
      <Box position={[3.47, 2.88, -12.43]} size={[2.72, 2.72, 0.12]} color="#89998D" metalness={0.14} />
      <Box position={[3.47, 2.88, -12.34]} size={[2.34, 2.34, 0.05]} color="#26312C" />
      <Box position={[3.47, 3.2, -12.28]} size={[1.58, 0.08, 0.035]} color="#F2F0E8" />
      <Box position={[3.47, 2.78, -12.28]} size={[1.11, 0.48, 0.035]} color="#B77C5A" />

      <Box position={[-1.82, 2.2, -15.08]} size={[0.22, 4.4, 0.28]} color="#B77C5A" metalness={0.4} />
      <Box position={[1.82, 2.2, -15.08]} size={[0.22, 4.4, 0.28]} color="#B77C5A" metalness={0.4} />
      <Box position={[0, 4.28, -15.08]} size={[3.86, 0.22, 0.28]} color="#B77C5A" metalness={0.4} />
      <Box
        position={[0, 2.25, -16.35]}
        size={[7.2, 4.6, 0.12]}
        color="#F2F0E8"
        roughness={0.92}
        emissive="#F2F0E8"
        emissiveIntensity={0.28}
      />
    </>
  );
}

export default function StudioRoomCanvas({ progress, onReady }: StudioRoomCanvasProps) {
  return (
    <Canvas
      camera={{ position: cameraPath[0]!, fov: 56, near: 0.1, far: 50 }}
      dpr={[1, 1.35]}
      gl={{ antialias: true, alpha: false }}
      onCreated={onReady}
    >
      <color attach="background" args={["#101A18"]} />
      <ambientLight intensity={0.95} />
      <directionalLight position={[-3, 7, 4]} intensity={2.25} color="#F2F0E8" />
      <pointLight position={[0, 4.4, -4.2]} intensity={16} distance={11} color="#C3B9A5" />
      <pointLight position={[0, 4.3, -10]} intensity={13} distance={9} color="#89998D" />
      <Environment resolution={64}>
        <Lightformer intensity={1.6} position={[0, 6, 0]} scale={[11, 4, 1]} />
        <Lightformer
          intensity={1.1}
          color="#B77C5A"
          position={[6, 2.6, -5]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[8, 2.5, 1]}
        />
      </Environment>
      <RoomArchitecture />
      <CameraTravel progress={progress} />
    </Canvas>
  );
}