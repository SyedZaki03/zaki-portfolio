import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  OrbitControls,
  Sparkles,
} from "@react-three/drei";

function FloatingCore({ reducedMotion }) {
  const coreRef = useRef();
  const ringRef = useRef();
  const shapeRef = useRef();

  useFrame((_, delta) => {
    if (reducedMotion) return;

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.22;
      coreRef.current.rotation.x += delta * 0.12;
    }

    if (ringRef.current) {
      ringRef.current.rotation.x += delta * 0.16;
      ringRef.current.rotation.y += delta * 0.12;
    }

    if (shapeRef.current) {
      shapeRef.current.rotation.x -= delta * 0.2;
      shapeRef.current.rotation.y += delta * 0.25;
    }
  });

  return (
    <>
      <ambientLight intensity={0.8} />

      <pointLight position={[3, 3, 4]} intensity={18} color="#38bdf8" />

      <pointLight position={[-3, -2, 3]} intensity={13} color="#a78bfa" />

      <Float
        speed={reducedMotion ? 0 : 2}
        rotationIntensity={0.4}
        floatIntensity={0.8}
      >
        <group ref={coreRef}>
          <mesh>
            <icosahedronGeometry args={[1.25, 4]} />
            <MeshDistortMaterial
              color="#1676bd"
              emissive="#075985"
              emissiveIntensity={0.7}
              roughness={0.18}
              metalness={0.75}
              distort={0.28}
              speed={reducedMotion ? 0 : 2.2}
            />
          </mesh>

          <mesh scale={1.08}>
            <icosahedronGeometry args={[1.25, 2]} />
            <meshBasicMaterial
              color="#7dd3fc"
              wireframe
              transparent
              opacity={0.28}
            />
          </mesh>
        </group>
      </Float>

      <group ref={ringRef}>
        <mesh rotation={[1.1, 0.3, 0.4]}>
          <torusGeometry args={[1.85, 0.012, 12, 120]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#38bdf8"
            emissiveIntensity={2}
          />
        </mesh>

        <mesh rotation={[0.4, 1.1, 0.8]}>
          <torusGeometry args={[2.15, 0.009, 12, 120]} />
          <meshStandardMaterial
            color="#a78bfa"
            emissive="#a78bfa"
            emissiveIntensity={1.8}
          />
        </mesh>
      </group>

      <Float speed={reducedMotion ? 0 : 3} floatIntensity={1.3}>
        <mesh ref={shapeRef} position={[2, 1.35, 0.2]}>
          <octahedronGeometry args={[0.28, 0]} />
          <meshStandardMaterial
            color="#a78bfa"
            emissive="#7c3aed"
            emissiveIntensity={1.5}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
      </Float>

      <Float speed={reducedMotion ? 0 : 2.5} floatIntensity={1.2}>
        <mesh position={[-2, -1.25, 0.3]}>
          <dodecahedronGeometry args={[0.28, 0]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#0284c7"
            emissiveIntensity={1.5}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
      </Float>

      <Sparkles
        count={56}
        scale={6}
        size={1.8}
        speed={reducedMotion ? 0 : 0.35}
        opacity={0.7}
        color="#7dd3fc"
      />
    </>
  );
}

export default function AboutScene({
  isInView = true,
  reducedMotion = false,
}) {
  return (
    <Canvas
      aria-hidden="true"
      camera={{ position: [0, 0, 7], fov: 42 }}
      dpr={[1, 1.1]}
      frameloop={reducedMotion || !isInView ? "demand" : "always"}
      gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
    >
      <FloatingCore reducedMotion={reducedMotion} />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping={!reducedMotion}
        dampingFactor={0.05}
        rotateSpeed={0.45}
      />
    </Canvas>
  );
}
