import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const EXTRUDE_OPTS = {
  depth: 0.24,
  bevelEnabled: true,
  bevelThickness: 0.035,
  bevelSize: 0.025,
  bevelSegments: 3,
};

function createLetterShapes() {
  // A
  const A = new THREE.Shape();
  A.moveTo(0, 0);
  A.lineTo(0.32, 0.95);
  A.lineTo(0.56, 0.95);
  A.lineTo(0.88, 0);
  A.lineTo(0.66, 0);
  A.lineTo(0.58, 0.24);
  A.lineTo(0.3, 0.24);
  A.lineTo(0.22, 0);
  A.closePath();
  const aHole = new THREE.Path();
  aHole.moveTo(0.35, 0.42);
  aHole.lineTo(0.44, 0.72);
  aHole.lineTo(0.53, 0.42);
  aHole.closePath();
  A.holes.push(aHole);

  // N
  const N = new THREE.Shape();
  N.moveTo(0, 0);
  N.lineTo(0, 0.95);
  N.lineTo(0.22, 0.95);
  N.lineTo(0.56, 0.34);
  N.lineTo(0.56, 0.95);
  N.lineTo(0.76, 0.95);
  N.lineTo(0.76, 0);
  N.lineTo(0.54, 0);
  N.lineTo(0.2, 0.61);
  N.lineTo(0.2, 0);
  N.closePath();

  // K
  const K = new THREE.Shape();
  K.moveTo(0, 0);
  K.lineTo(0, 0.95);
  K.lineTo(0.22, 0.95);
  K.lineTo(0.22, 0.54);
  K.lineTo(0.56, 0.95);
  K.lineTo(0.82, 0.95);
  K.lineTo(0.42, 0.48);
  K.lineTo(0.84, 0);
  K.lineTo(0.56, 0);
  K.lineTo(0.22, 0.41);
  K.lineTo(0.22, 0);
  K.closePath();

  // I
  const I = new THREE.Shape();
  I.moveTo(0, 0);
  I.lineTo(0.22, 0);
  I.lineTo(0.22, 0.95);
  I.lineTo(0, 0.95);
  I.closePath();

  // T
  const T = new THREE.Shape();
  T.moveTo(0.27, 0);
  T.lineTo(0.49, 0);
  T.lineTo(0.49, 0.75);
  T.lineTo(0.76, 0.75);
  T.lineTo(0.76, 0.95);
  T.lineTo(0, 0.95);
  T.lineTo(0, 0.75);
  T.lineTo(0.27, 0.75);
  T.closePath();

  return [
    { shape: A, x: -2.05, accent: false },
    { shape: N, x: -1.0, accent: false },
    { shape: K, x: -0.05, accent: false },
    { shape: I, x: 0.96, accent: true },
    { shape: T, x: 1.36, accent: true },
  ];
}

function NameMesh({ pointerRef }) {
  const groupRef = useRef(null);

  const letters = useMemo(() => {
    return createLetterShapes().map((item) => ({
      ...item,
      geometry: new THREE.ExtrudeGeometry(item.shape, EXTRUDE_OPTS),
    }));
  }, []);

  useEffect(() => {
    return () => {
      letters.forEach((l) => l.geometry.dispose());
    };
  }, [letters]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    const targetY = Math.sin(t * 0.6) * 0.18 + pointerRef.current.x * 0.42;
    const targetX = Math.cos(t * 0.45) * 0.06 - pointerRef.current.y * 0.25;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.07);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.07);
  });

  return (
    <group ref={groupRef} position={[0, -0.46, -0.12]}>
      {letters.map((l, idx) => (
        <mesh key={idx} geometry={l.geometry} position={[l.x, 0, 0]}>
          <meshStandardMaterial
            color={l.accent ? '#FF6B50' : '#F5F5F5'}
            emissive={l.accent ? '#FF6B50' : '#000000'}
            emissiveIntensity={l.accent ? 0.28 : 0}
            metalness={0.82}
            roughness={0.18}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function SpatialTypography({ inView }) {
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
      className="spatial-type-canvas"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.2], fov: 38 }}
        frameloop={inView ? 'always' : 'never'}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.45} />
        <directionalLight position={[4, 3, 5]} intensity={2.1} color="#FF6B50" />
        <directionalLight position={[-4, -2, 3]} intensity={1.5} color="#8B5CF6" />
        <NameMesh pointerRef={pointerRef} />
      </Canvas>
    </div>
  );
}
