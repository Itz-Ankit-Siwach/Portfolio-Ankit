import { useMemo, useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const CORAL = new THREE.Color('#FF6B50');
const VIOLET = new THREE.Color('#8B5CF6');
const OFF_WHITE = new THREE.Color('#F5F5F5');

function NeuralField({ nodeCount, pointerRef }) {
  const meshRef = useRef(null);
  const linesRef = useRef(null);
  const { camera } = useThree();

  const dummy = useMemo(() => new THREE.Object3D(), []);

  const nodes = useMemo(() => {
    const arr = [];
    for (let i = 0; i < nodeCount; i++) {
      const x = (Math.random() - 0.5) * 14;
      const y = (Math.random() - 0.5) * 8;
      const z = (Math.random() - 0.5) * 6 - 1;
      const roll = Math.random();
      const color = roll > 0.42 ? CORAL : roll > 0.16 ? VIOLET : OFF_WHITE;
      arr.push({
        base: new THREE.Vector3(x, y, z),
        pos: new THREE.Vector3(x, y, z),
        phase: Math.random() * Math.PI * 2,
        speed: 0.25 + Math.random() * 0.35,
        scale: 0.04 + Math.random() * 0.045,
        color,
      });
    }
    return arr;
  }, [nodeCount]);

  // Pre-allocate max possible segments
  const maxSegments = (nodeCount * (nodeCount - 1)) / 2;
  const linePositions = useMemo(() => new Float32Array(maxSegments * 6), [maxSegments]);
  const lineColors = useMemo(() => new Float32Array(maxSegments * 6), [maxSegments]);

  const lineGeometry = useMemo(() => {
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    geom.setAttribute('color', new THREE.BufferAttribute(lineColors, 3));
    geom.setDrawRange(0, 0);
    return geom;
  }, [linePositions, lineColors]);

  useEffect(() => {
    if (!meshRef.current) return;
    nodes.forEach((node, i) => {
      meshRef.current.setColorAt(i, node.color);
    });
    if (meshRef.current.instanceColor) {
      meshRef.current.instanceColor.needsUpdate = true;
    }
  }, [nodes]);

  useEffect(() => {
    return () => {
      lineGeometry.dispose();
    };
  }, [lineGeometry]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const px = pointerRef.current.x * 4.5;
    const py = pointerRef.current.y * 2.8;

    // Subtle camera parallax
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointerRef.current.x * 0.65, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, pointerRef.current.y * 0.45, 0.04);
    camera.lookAt(0, 0, -1);

    // Update node positions with organic drift + cursor reactivity
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      const driftX = Math.sin(t * n.speed + n.phase) * 0.35;
      const driftY = Math.cos(t * n.speed * 0.85 + n.phase) * 0.3;
      const driftZ = Math.sin(t * n.speed * 0.6 + n.phase) * 0.25;

      let tx = n.base.x + driftX;
      let ty = n.base.y + driftY;
      const tz = n.base.z + driftZ;

      const dx = tx - px;
      const dy = ty - py;
      const distSq = dx * dx + dy * dy;
      if (distSq < 9 && distSq > 0.001) {
        const force = (1 - Math.sqrt(distSq) / 3) * 0.55;
        tx += dx * force * 0.35;
        ty += dy * force * 0.35;
      }

      n.pos.lerp(new THREE.Vector3(tx, ty, tz), 0.08);
      dummy.position.copy(n.pos);
      const pulse = 1 + Math.sin(t * 1.6 + n.phase) * 0.16;
      dummy.scale.setScalar(n.scale * pulse);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;

    // Update dynamic connections
    let segIdx = 0;
    const maxDist = 2.7;
    const maxDistSq = maxDist * maxDist;

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i].pos;
        const b = nodes[j].pos;
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dz = a.z - b.z;
        const d2 = dx * dx + dy * dy + dz * dz;

        if (d2 < maxDistSq) {
          const alpha = 1 - Math.sqrt(d2) / maxDist;
          const offset = segIdx * 6;
          linePositions[offset] = a.x;
          linePositions[offset + 1] = a.y;
          linePositions[offset + 2] = a.z;
          linePositions[offset + 3] = b.x;
          linePositions[offset + 4] = b.y;
          linePositions[offset + 5] = b.z;

          const cA = nodes[i].color;
          const cB = nodes[j].color;
          lineColors[offset] = cA.r * alpha;
          lineColors[offset + 1] = cA.g * alpha;
          lineColors[offset + 2] = cA.b * alpha;
          lineColors[offset + 3] = cB.r * alpha;
          lineColors[offset + 4] = cB.g * alpha;
          lineColors[offset + 5] = cB.b * alpha;
          segIdx++;
        }
      }
    }

    lineGeometry.attributes.position.needsUpdate = true;
    lineGeometry.attributes.color.needsUpdate = true;
    lineGeometry.setDrawRange(0, segIdx * 2);
  });

  return (
    <>
      <instancedMesh ref={meshRef} args={[null, null, nodeCount]}>
        <sphereGeometry args={[1, 10, 10]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
      <lineSegments ref={linesRef} geometry={lineGeometry}>
        <lineBasicMaterial vertexColors transparent opacity={0.34} depthWrite={false} />
      </lineSegments>
    </>
  );
}

export default function NeuralNetworkHero({ inView, isMobile, pointerRef }) {
  const nodeCount = isMobile ? 22 : 44;

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 7.5], fov: 48 }}
      frameloop={inView ? 'always' : 'never'}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ width: '100%', height: '100%', pointerEvents: 'none' }}
    >
      <NeuralField nodeCount={nodeCount} pointerRef={pointerRef} />
    </Canvas>
  );
}
