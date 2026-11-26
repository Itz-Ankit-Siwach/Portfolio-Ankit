import { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

const ORBITAL_NODES = [
  // Ring 1 — Core AI / GenAI
  { name: 'Python', ring: 0, angle: 0, color: '#FF6B50' },
  { name: 'LangChain', ring: 0, angle: 1.57, color: '#FF6B50' },
  { name: 'Claude', ring: 0, angle: 3.14, color: '#8B5CF6' },
  { name: 'Pinecone', ring: 0, angle: 4.71, color: '#8B5CF6' },
  // Ring 2 — ML & Vision
  { name: 'OpenCV', ring: 1, angle: 0.4, color: '#FF6B50' },
  { name: 'MediaPipe', ring: 1, angle: 1.97, color: '#F5F5F5' },
  { name: 'Scikit-learn', ring: 1, angle: 3.54, color: '#8B5CF6' },
  { name: 'LangGraph', ring: 1, angle: 5.11, color: '#FF6B50' },
  // Ring 3 — Full-Stack & DXP
  { name: 'Flask', ring: 2, angle: 0.9, color: '#F5F5F5' },
  { name: 'React', ring: 2, angle: 2.15, color: '#8B5CF6' },
  { name: 'Java', ring: 2, angle: 3.4, color: '#FF6B50' },
  { name: 'Contentstack', ring: 2, angle: 4.65, color: '#F5F5F5' },
  { name: 'AEM', ring: 2, angle: 5.8, color: '#8B5CF6' },
];

const RINGS = [
  { radius: 2.0, speed: 0.34, tilt: [0.35, 0.2, 0] },
  { radius: 2.85, speed: -0.24, tilt: [-0.45, 0.3, 0.2] },
  { radius: 3.65, speed: 0.16, tilt: [0.22, -0.4, -0.25] },
];

function OrbitNode({ node, ringCfg, selectedSkill, onSelectSkill }) {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);
  const isSelected = selectedSkill === node.name;

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    const a = node.angle + t * ringCfg.speed;
    ref.current.position.set(
      Math.cos(a) * ringCfg.radius,
      0,
      Math.sin(a) * ringCfg.radius
    );
  });

  const handleSelect = (e) => {
    e.stopPropagation();
    onSelectSkill(isSelected ? null : node.name);
  };

  return (
    <group ref={ref}>
      {/* Larger invisible hit-sphere for easy clicking while orbiting */}
      <mesh
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
        onClick={handleSelect}
      >
        <sphereGeometry args={[0.28, 10, 10]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      <mesh scale={isSelected ? 1.45 : hovered ? 1.28 : 1}>
        <sphereGeometry args={[0.11, 16, 16]} />
        <meshStandardMaterial
          color={node.color}
          emissive={node.color}
          emissiveIntensity={isSelected || hovered ? 1.6 : 0.75}
          roughness={0.2}
          metalness={0.5}
        />
      </mesh>
      <Html
        center
        distanceFactor={8.5}
        style={{ pointerEvents: 'auto', userSelect: 'none' }}
      >
        <button
          type="button"
          onClick={handleSelect}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className={`orbital-node-label ${hovered ? 'hovered' : ''} ${
            isSelected ? 'selected' : ''
          }`}
        >
          {node.name}
        </button>
      </Html>
    </group>
  );
}

function OrbitalSystem({ selectedSkill, onSelectSkill }) {
  const coreRef = useRef(null);
  const shellRef = useRef(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.4;
      coreRef.current.rotation.x = Math.sin(t * 0.5) * 0.2;
    }
    if (shellRef.current) {
      shellRef.current.rotation.y = -t * 0.25;
      shellRef.current.rotation.z = t * 0.15;
    }
  });

  const ringGeometries = useMemo(
    () => RINGS.map((r) => new THREE.TorusGeometry(r.radius, 0.008, 8, 96)),
    []
  );

  return (
    <group>
      {/* Central Core */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[0.62, 1]} />
        <meshStandardMaterial
          color="#FF6B50"
          emissive="#FF6B50"
          emissiveIntensity={0.65}
          metalness={0.85}
          roughness={0.18}
        />
      </mesh>
      <mesh ref={shellRef}>
        <icosahedronGeometry args={[0.92, 1]} />
        <meshBasicMaterial color="#8B5CF6" wireframe transparent opacity={0.35} />
      </mesh>

      {/* Orbital Rings & Nodes */}
      {RINGS.map((ringCfg, ringIdx) => (
        <group key={ringIdx} rotation={ringCfg.tilt}>
          <mesh geometry={ringGeometries[ringIdx]} rotation={[Math.PI / 2, 0, 0]}>
            <meshBasicMaterial color="#ffffff" transparent opacity={0.12} />
          </mesh>
          {ORBITAL_NODES.filter((n) => n.ring === ringIdx).map((node) => (
            <OrbitNode
              key={node.name}
              node={node}
              ringCfg={ringCfg}
              selectedSkill={selectedSkill}
              onSelectSkill={onSelectSkill}
            />
          ))}
        </group>
      ))}
    </group>
  );
}

export default function OrbitalTechScene({ inView, selectedSkill, onSelectSkill }) {
  return (
    <div className="orbital-canvas-wrap">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 2.2, 8.2], fov: 44 }}
        frameloop={inView ? 'always' : 'never'}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.45} />
        <pointLight position={[4, 4, 4]} intensity={2.2} color="#FF6B50" />
        <pointLight position={[-4, -3, 3]} intensity={1.6} color="#8B5CF6" />
        <OrbitalSystem selectedSkill={selectedSkill} onSelectSkill={onSelectSkill} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          rotateSpeed={0.55}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={(Math.PI * 3) / 4}
        />
      </Canvas>
    </div>
  );
}
