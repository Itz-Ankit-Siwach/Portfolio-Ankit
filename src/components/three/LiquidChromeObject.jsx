import { useMemo, useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

function ChromeMesh({ pointerRef }) {
  const meshRef = useRef(null);
  const ringRef = useRef(null);

  const geometry = useMemo(() => new THREE.IcosahedronGeometry(1.32, 28), []);
  const basePositions = useMemo(
    () => Float32Array.from(geometry.attributes.position.array),
    [geometry]
  );

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const pos = geometry.attributes.position;
    const arr = pos.array;

    for (let i = 0; i < arr.length; i += 3) {
      const bx = basePositions[i];
      const by = basePositions[i + 1];
      const bz = basePositions[i + 2];

      const noise =
        Math.sin(bx * 2.1 + t * 0.9) * 0.085 +
        Math.cos(by * 2.4 - t * 0.75) * 0.085 +
        Math.sin(bz * 2.2 + t * 1.1) * 0.075;

      const scale = 1 + noise;
      arr[i] = bx * scale;
      arr[i + 1] = by * scale;
      arr[i + 2] = bz * scale;
    }

    pos.needsUpdate = true;
    geometry.computeVertexNormals();

    if (meshRef.current) {
      const targetRotY = t * 0.22 + pointerRef.current.x * 0.55;
      const targetRotX = Math.sin(t * 0.35) * 0.14 - pointerRef.current.y * 0.45;
      meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, targetRotY, 0.06);
      meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, targetRotX, 0.06);
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.18;
      ringRef.current.rotation.x = 1.18 + pointerRef.current.y * 0.25;
      ringRef.current.rotation.y = pointerRef.current.x * 0.35;
    }
  });

  return (
    <group>
      <mesh ref={meshRef} geometry={geometry}>
        <meshPhysicalMaterial
          color="#16161A"
          metalness={1}
          roughness={0.07}
          clearcoat={1}
          clearcoatRoughness={0.06}
          envMapIntensity={1.6}
        />
      </mesh>
      <mesh ref={ringRef}>
        <torusGeometry args={[1.92, 0.014, 16, 100]} />
        <meshBasicMaterial color="#FF6B50" transparent opacity={0.45} />
      </mesh>
    </group>
  );
}

export default function LiquidChromeObject({ inView }) {
  const pointerRef = useRef({ x: 0, y: 0 });

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    pointerRef.current.y = -((e.clientY - rect.top) / rect.height - 0.5) * 2;
  };

  const handlePointerLeave = () => {
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
  };

  return (
    <div
      className="chrome-canvas-shell"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 4.4], fov: 42 }}
        frameloop={inView ? 'always' : 'never'}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.25} />
        <directionalLight position={[4, 4, 4]} intensity={1.8} color="#FF6B50" />
        <directionalLight position={[-4, -3, 2]} intensity={1.3} color="#8B5CF6" />
        <ChromeMesh pointerRef={pointerRef} />
        <Environment resolution={128}>
          <group rotation={[-Math.PI / 3, 0, 1]}>
            <Lightformer
              form="circle"
              intensity={4}
              color="#FF6B50"
              position={[3, 2, 2]}
              scale={2.5}
            />
            <Lightformer
              form="ring"
              intensity={3}
              color="#8B5CF6"
              position={[-3, -2, 2]}
              scale={3}
            />
            <Lightformer
              form="rect"
              intensity={2.5}
              color="#F5F5F5"
              position={[0, 4, -2]}
              scale={[5, 1.5, 1]}
            />
          </group>
        </Environment>
      </Canvas>
    </div>
  );
}
