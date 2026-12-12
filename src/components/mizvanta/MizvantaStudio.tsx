"use client";

import * as THREE from "three";
import { memo, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";

type V3 = [number, number, number];

export interface StudioProps {
  progress?: number;
  lowPower?: boolean;
  animate?: boolean;
}

const COLORS = {
  background: "#030712",
  cyan: "#22e4ff",
  wall: "#0a0f17",
  metal: "#242b34",
  floor: "#101720",
};

const box = new THREE.BoxGeometry(1, 1, 1);
const materials = {
  wall: new THREE.MeshStandardMaterial({ color: COLORS.wall, roughness: 0.8 }),
  metal: new THREE.MeshStandardMaterial({ color: COLORS.metal, metalness: 0.8, roughness: 0.35 }),
  floor: new THREE.MeshStandardMaterial({ color: COLORS.floor, metalness: 0.15, roughness: 0.35 }),
  glow: new THREE.MeshBasicMaterial({ color: COLORS.cyan, toneMapped: false }),
  screen: new THREE.MeshBasicMaterial({ color: "#07121c" }),
};

const Slab = memo(function Slab({
  position,
  scale,
  material,
}: {
  position: V3;
  scale: V3;
  material: THREE.Material;
}) {
  return <mesh geometry={box} material={material} position={position} scale={scale} />;
});

function StudioEnvironment() {
  return (
    <Environment resolution={64} frames={1} background={false}>
      <Lightformer form="rect" intensity={0.7} color={COLORS.cyan} position={[0, 6, 0]} rotation-x={Math.PI / 2} scale={[16, 3, 1]} />
      <Lightformer form="rect" intensity={0.4} color="#8bbbc9" position={[0, 3, -10]} scale={[8, 2, 1]} />
    </Environment>
  );
}

function StudioShell() {
  return (
    <group>
      <Slab position={[-10, 2.3, 0]} scale={[0.2, 4.6, 56]} material={materials.wall} />
      <Slab position={[10, 2.3, 0]} scale={[0.2, 4.6, 56]} material={materials.wall} />
      <Slab position={[0, 2.3, -28]} scale={[20, 4.6, 0.2]} material={materials.wall} />
      <Slab position={[0, 4.7, -4]} scale={[20, 0.2, 48]} material={materials.wall} />
      <Slab position={[0, -0.08, 0]} scale={[20, 0.16, 56]} material={materials.floor} />
      {[-9.7, 9.7].map((x) => (
        <Slab key={x} position={[x, 4.55, -4]} scale={[0.12, 0.05, 48]} material={materials.glow} />
      ))}
    </group>
  );
}

function GlassPartition({ position, width, lowPower }: { position: V3; width: number; lowPower: boolean }) {
  return (
    <group position={position}>
      <mesh>
        <boxGeometry args={[width, 3.2, 0.035]} />
        {lowPower ? (
          <meshPhysicalMaterial color="#b8d4de" transparent opacity={0.1} roughness={0.2} depthWrite={false} />
        ) : (
          <meshPhysicalMaterial color="#b8d4de" transparent opacity={0.18} roughness={0.12} transmission={0.85} thickness={0.5} />
        )}
      </mesh>
      <Slab position={[0, -1.55, 0]} scale={[width, 0.06, 0.08]} material={materials.metal} />
      <Slab position={[0, -1.48, 0.045]} scale={[width, 0.012, 0.006]} material={materials.glow} />
    </group>
  );
}

function useScreenTexture(kind: "design" | "code") {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 576;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Unable to create the studio screen canvas context.");

    context.fillStyle = "#080d14";
    context.fillRect(0, 0, 1024, 576);
    context.fillStyle = "#111a25";
    context.fillRect(0, 0, 1024, 38);
    context.fillStyle = COLORS.cyan;
    context.fillRect(18, 17, 8, 8);
    context.fillStyle = "#95a6b8";
    context.font = "16px Arial";
    context.fillText(kind === "design" ? "Mizvanta / Website concept" : "src / project.tsx", 42, 25);

    if (kind === "design") {
      context.fillStyle = "#0e1722";
      context.fillRect(0, 38, 190, 538);
      for (let i = 0; i < 13; i++) {
        context.fillStyle = i % 4 === 0 ? "#203246" : "#17222f";
        context.fillRect(22, 68 + i * 32, 90 + ((i * 17) % 70), 8);
      }
      context.fillStyle = "#111c29";
      context.fillRect(225, 70, 555, 455);
      context.fillStyle = "#e8f4f8";
      context.font = "bold 38px Arial";
      context.fillText("Digital experiences,", 266, 190);
      context.fillText("built with purpose.", 266, 238);
      context.fillStyle = "#74879b";
      context.fillRect(266, 272, 310, 8);
      context.fillRect(266, 291, 240, 8);
      context.fillStyle = COLORS.cyan;
      context.fillRect(266, 325, 128, 38);
      context.fillStyle = "#101b27";
      context.fillRect(798, 70, 200, 455);
    } else {
      context.fillStyle = "#101822";
      context.fillRect(0, 38, 52, 538);
      const lines = [
        "import { useMemo } from \"react\";",
        "export function Studio() {",
        "  const project = useProject();",
        "  return (",
        "    <Experience",
        "      project={project}",
        "      motion=\"thoughtful\"",
        "    />",
        "  );",
        "}",
      ];
      context.font = "20px monospace";
      lines.forEach((line, index) => {
        const y = 92 + index * 39;
        context.fillStyle = "#34475c";
        context.fillText(String(index + 1).padStart(2, "0"), 12, y);
        context.fillStyle = index % 3 === 0 ? "#87e8ef" : "#c7d2df";
        context.fillText(line, 72, y);
      });
    }

    const result = new THREE.CanvasTexture(canvas);
    result.colorSpace = THREE.SRGBColorSpace;
    result.anisotropy = 4;
    return result;
  }, [kind]);
  useEffect(() => () => texture.dispose(), [texture]);
  return texture;
}

function Screen({ kind }: { kind: "design" | "code" }) {
  const texture = useScreenTexture(kind);
  return (
    <mesh position={[0, 1.3, -0.225]}>
      <planeGeometry args={[1.42, 0.87]} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  );
}

function Desk({ position, rotation = 0, kind = "design" }: { position: V3; rotation?: number; kind?: "design" | "code" }) {
  return (
    <group position={position} rotation-y={rotation}>
      <Slab position={[0, 0.74, 0]} scale={[2.6, 0.06, 1]} material={materials.metal} />
      {[-1.1, 1.1].map((x) => (
        <Slab key={x} position={[x, 0.36, 0]} scale={[0.06, 0.72, 0.72]} material={materials.metal} />
      ))}
      <Slab position={[0, 1.3, -0.28]} scale={[1.5, 0.95, 0.08]} material={materials.metal} />
      <Screen kind={kind} />
      <Slab position={[0, 0.7, 0.5]} scale={[2.4, 0.014, 0.02]} material={materials.glow} />
    </group>
  );
}

function RoomZones({ lowPower }: { lowPower: boolean }) {
  return (
    <group>
      <GlassPartition position={[-6, 1.6, 17]} width={8} lowPower={lowPower} />
      <GlassPartition position={[6, 1.6, 17]} width={8} lowPower={lowPower} />
      <Desk position={[-3.4, 0, 8]} rotation={0.35} />
      <Desk position={[3.4, 0, 5]} rotation={-0.35} />
      <GlassPartition position={[-6, 1.6, 1]} width={8} lowPower={lowPower} />
      <GlassPartition position={[6, 1.6, 1]} width={8} lowPower={lowPower} />
      <Desk position={[-3.2, 0, -5]} rotation={0.5} kind="code" />
      <Desk position={[3.2, 0, -8]} rotation={-0.5} kind="code" />
      {Array.from({ length: 10 }, (_, i) => (
        <group key={i} position={[8.4, 0, -10 - i * 0.08]}>
          <Slab position={[0, 1.1, 0]} scale={[0.7, 2.2, 0.75]} material={materials.metal} />
          {Array.from({ length: 4 }, (_, j) => (
            <Slab key={j} position={[0, 0.4 + j * 0.4, 0.39]} scale={[0.48, 0.018, 0.014]} material={materials.glow} />
          ))}
        </group>
      ))}
    </group>
  );
}

function FeatureWall() {
  const logo = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1600;
    canvas.height = 320;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Unable to create the studio wordmark canvas context.");
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = "600 170px Arial";
    context.fillStyle = "#dffbff";
    context.shadowColor = COLORS.cyan;
    context.shadowBlur = 28;
    context.fillText("MIZVANTA TECH", canvas.width / 2, canvas.height / 2);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }, []);
  useEffect(() => () => logo.dispose(), [logo]);
  return (
    <group position={[0, 0, -23.5]}>
      <Slab position={[0, 2.3, 0]} scale={[19.8, 4.6, 0.12]} material={materials.metal} />
      {Array.from({ length: 39 }, (_, i) => (
        <Slab key={i} position={[-9.5 + i * 0.5, 2.3, 0.08]} scale={[0.12, 4.5, 0.15]} material={materials.wall} />
      ))}
      <mesh position={[0, 2.6, 0.17]}>
        <planeGeometry args={[9.4, 1.8]} />
        <meshBasicMaterial map={logo} transparent toneMapped={false} />
      </mesh>
      <Float speed={1.2} rotationIntensity={0.08} floatIntensity={0.16} position={[-5, 1.7, 1]}>
        <Slab position={[0, 0, 0]} scale={[1.1, 0.9, 0.9]} material={materials.glow} />
      </Float>
      <Float speed={1} rotationIntensity={0.08} floatIntensity={0.14} position={[5, 1.7, 1]}>
        <Slab position={[0, 0, 0]} scale={[1.1, 0.9, 0.9]} material={materials.glow} />
      </Float>
    </group>
  );
}

const POSITIONS: V3[] = [
  [0, 1.7, 27],
  [0, 1.65, 20],
  [0, 1.6, 14],
  [-0.6, 1.62, 8],
  [0.4, 1.6, 3],
  [0.6, 1.6, -2],
  [0.2, 1.7, -8],
  [0, 2.3, -14],
];

function CameraRig({ progress }: { progress: number }) {
  const { camera, invalidate } = useThree();
  const target = useRef(progress);
  const current = useRef(progress);
  const curve = useMemo(
    () => new THREE.CatmullRomCurve3(POSITIONS.map((point) => new THREE.Vector3(...point)), false, "centripetal"),
    [],
  );

  useEffect(() => {
    target.current = THREE.MathUtils.clamp(progress, 0, 1);
    invalidate();
  }, [progress, invalidate]);

  useFrame((_, dt) => {
    current.current += (target.current - current.current) * (1 - Math.exp(-Math.min(dt, 0.1) * 7));
    const t = THREE.MathUtils.clamp(current.current, 0, 1);
    curve.getPoint(t, camera.position);
    const look = curve.getPoint(Math.min(1, t + 0.035));
    camera.lookAt(look.x, look.y - 0.2, look.z);
    if (Math.abs(target.current - current.current) > 0.0002) invalidate();
  });
  return null;
}

function Animator({ enabled }: { enabled: boolean }) {
  const invalidate = useThree((state) => state.invalidate);
  useEffect(() => {
    if (!enabled || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!document.hidden) invalidate();
    }, 50);
    return () => window.clearInterval(id);
  }, [enabled, invalidate]);
  return null;
}

export function MizvantaStudioScene({ progress = 0, lowPower = false, animate = true }: StudioProps) {
  return (
    <>
      <color attach="background" args={[COLORS.background]} />
      <fogExp2 attach="fog" args={["#040810", 0.025]} />
      <ambientLight intensity={0.35} />
      <StudioEnvironment />
      <StudioShell />
      <RoomZones lowPower={lowPower} />
      <FeatureWall />
      <pointLight position={[0, 3, 16]} intensity={18} distance={18} color="#9fdcf0" />
      <pointLight position={[0, 3, -12]} intensity={12} distance={16} color={COLORS.cyan} />
      <CameraRig progress={progress} />
      <Animator enabled={animate} />
    </>
  );
}

/** Canvas-based studio walkthrough; the WebGL scene is mounted only after hydration. */
export function MizvantaStudio({
  className,
  style,
  ...props
}: StudioProps & { className?: string; style?: CSSProperties }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <div className={className} style={{ width: "100%", height: "100%", background: COLORS.background, ...style }} />;
  }

  return (
    <Canvas
      className={className}
      style={{ width: "100%", height: "100%", background: COLORS.background, ...style }}
      frameloop="demand"
      dpr={[1, 1.75]}
      camera={{ fov: 50, near: 0.1, far: 120, position: [0, 1.7, 27] }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
    >
      <MizvantaStudioScene {...props} />
    </Canvas>
  );
}

export default MizvantaStudio;
