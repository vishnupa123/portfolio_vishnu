import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

/**
 * A slow parallax group that gently leans toward the pointer.
 * This is the new motion language: soft, weighted, organic.
 */
function ParallaxGroup({ children }) {
  const group = useRef(null);

  useFrame((state, delta) => {
    if (!group.current) return;
    const { x, y } = state.pointer;
    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      x * 0.26,
      2.4,
      delta
    );
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      -y * 0.18,
      2.4,
      delta
    );
  });

  return <group ref={group}>{children}</group>;
}

/** Large iridescent blob — the centrepiece of the hero. */
function IridescentBlob() {
  return (
    <Float speed={1.3} rotationIntensity={0.45} floatIntensity={1.1}>
      <mesh position={[0.55, 0.5, -0.6]} scale={1.32}>
        <sphereGeometry args={[1, 64, 64]} />
        <MeshDistortMaterial
          color="#c9b8ff"
          roughness={0.12}
          metalness={0.08}
          clearcoat={1}
          clearcoatRoughness={0.18}
          distort={0.34}
          speed={1.5}
        />
      </mesh>
    </Float>
  );
}

/** Violet torus with a warm highlight. */
function FloatingTorus() {
  return (
    <Float speed={1.1} rotationIntensity={0.8} floatIntensity={1.35}>
      <mesh position={[1.45, -0.95, -1.1]} rotation={[0.8, 0.25, 0.35]}>
        <torusGeometry args={[0.66, 0.24, 24, 72]} />
        <meshStandardMaterial color="#7c5cff" roughness={0.22} metalness={0.42} />
      </mesh>
    </Float>
  );
}

/** Coral low-poly gem. */
function CoralGem() {
  return (
    <Float speed={1.6} rotationIntensity={1.1} floatIntensity={1.4}>
      <mesh position={[-0.85, -1.0, -0.35]} scale={0.46} rotation={[0.4, 0.8, 0.1]}>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#ff9ecf"
          roughness={0.18}
          metalness={0.35}
          flatShading
        />
      </mesh>
    </Float>
  );
}

/** Small teal satellite sphere. */
function TealOrb() {
  return (
    <Float speed={2.1} rotationIntensity={0.4} floatIntensity={1.7}>
      <mesh position={[1.25, 1.25, -1.4]} scale={0.24}>
        <sphereGeometry args={[1, 48, 48]} />
        <meshStandardMaterial color="#12b8a6" roughness={0.15} metalness={0.55} />
      </mesh>
    </Float>
  );
}

/** Crescent-like torus off to the left for balance. */
function SandRing() {
  return (
    <Float speed={0.9} rotationIntensity={0.55} floatIntensity={1.0}>
      <mesh position={[-1.35, 1.15, -1.8]} rotation={[1.1, 0.2, 0.5]}>
        <torusGeometry args={[0.42, 0.1, 20, 64]} />
        <meshStandardMaterial color="#ffd9b0" roughness={0.3} metalness={0.25} />
      </mesh>
    </Float>
  );
}

const AuroraScene = ({ className = '' }) => {
  const wrapperRef = useRef(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const element = wrapperRef.current;
    if (!element || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrapperRef} className={className} aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        frameloop={visible ? 'always' : 'never'}
        camera={{ position: [0, 0, 6], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ pointerEvents: 'none' }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={1.15} />
          <directionalLight position={[5, 6, 4]} intensity={2.3} color="#ffffff" />
          <directionalLight position={[-4, -3, 2]} intensity={0.9} color="#ffd7c2" />
          <pointLight position={[2, 1, 3]} intensity={14} distance={14} color="#b9a7ff" />

          <ParallaxGroup>
            <IridescentBlob />
            <FloatingTorus />
            <CoralGem />
            <TealOrb />
            <SandRing />
            <Sparkles
              count={36}
              scale={[5.5, 4.5, 3.5]}
              size={2.2}
              speed={0.35}
              opacity={0.55}
              color="#7c5cff"
              position={[0.4, 0, 0]}
            />
          </ParallaxGroup>
        </Suspense>
      </Canvas>
    </div>
  );
};

export default AuroraScene;
