
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Stars } from "@react-three/drei";
import { useRef } from "react";

function FloatingObjects({ reducedMotion }) {
  const group = useRef();

  useFrame((state, delta) => {
    if (!group.current || reducedMotion) return;

    group.current.rotation.y += delta * 0.08;
    group.current.rotation.x +=
      (state.pointer.y * 0.12 - group.current.rotation.x) * 0.025;
    group.current.rotation.z +=
      (-state.pointer.x * 0.12 - group.current.rotation.z) * 0.025;
  });

  return (
    <group ref={group}>
      <Float
        speed={reducedMotion ? 0 : 1.5}
        rotationIntensity={0.5}
        floatIntensity={0.8}
      >
        <mesh position={[0, 0, 0]}>
          <icosahedronGeometry args={[1.25, 4]} />
          <MeshDistortMaterial
            color="#38bdf8"
            roughness={0.15}
            metalness={0.8}
            distort={0.28}
            speed={reducedMotion ? 0 : 1.7}
          />
        </mesh>
        <mesh scale={1.035}>
          <icosahedronGeometry args={[1.25, 2]} />
          <meshBasicMaterial
            color="#a5f3fc"
            wireframe
            transparent
            opacity={0.16}
          />
        </mesh>
      </Float>

      <Float
        speed={reducedMotion ? 0 : 2}
        rotationIntensity={1}
        floatIntensity={1}
      >
        <mesh position={[1.65, 1.1, -0.8]}>
          <torusGeometry args={[0.48, 0.12, 16, 80]} />
          <meshStandardMaterial
            color="#818cf8"
            metalness={0.85}
            roughness={0.2}
          />
        </mesh>
      </Float>

      <Float
        speed={reducedMotion ? 0 : 1.8}
        rotationIntensity={1}
        floatIntensity={1}
      >
        <mesh position={[-1.7, -1, -0.5]}>
          <octahedronGeometry args={[0.55, 0]} />
          <meshStandardMaterial
            color="#22d3ee"
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
      </Float>
    </group>
  );
}

export default function FloatingScene({ reducedMotion = false }) {
  return (
    <div className="floating-scene" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 45 }}
        dpr={[1, 1.15]}
        frameloop={reducedMotion ? "demand" : "always"}
        gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
      >
        <ambientLight intensity={1.5} />
        <directionalLight position={[3, 3, 4]} intensity={2.5} />
        <pointLight position={[-3, -2, 2]} color="#38bdf8" intensity={3} />

        <Stars
          radius={50}
          depth={30}
          count={140}
          factor={2}
          fade
          speed={reducedMotion ? 0 : 0.2}
        />

        <FloatingObjects reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
