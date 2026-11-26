import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  uniform sampler2D uTexture1;
  uniform sampler2D uTexture2;
  uniform float uDispFactor;
  uniform float uHover;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uPlaneSize;
  uniform vec2 uTex1Size;
  uniform vec2 uTex2Size;
  varying vec2 vUv;

  vec2 containUv(vec2 uv, vec2 planeSize, vec2 texSize) {
    float planeAspect = planeSize.x / max(planeSize.y, 0.001);
    float texAspect = texSize.x / max(texSize.y, 0.001);
    vec2 scale = vec2(1.0);
    if (texAspect > planeAspect) {
      scale.y = texAspect / planeAspect;
    } else {
      scale.x = planeAspect / texAspect;
    }
    return (uv - 0.5) * scale + 0.5;
  }

  vec4 sampleContained(sampler2D tex, vec2 uv) {
    if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
      return vec4(0.031, 0.031, 0.039, 1.0);
    }
    return texture2D(tex, uv);
  }

  void main() {
    vec2 uv = vUv;
    float dist = distance(uv, uMouse);
    float ripple = sin(dist * 22.0 - uTime * 3.6) * exp(-dist * 4.2) * 0.014 * uHover;

    float disp = sin(uv.y * 12.0 + uTime * 2.0) * 0.035 * sin(uDispFactor * 3.14159);
    vec2 distortedUv = uv + vec2(ripple + disp, ripple - disp * 0.6);

    vec2 uv1 = containUv(distortedUv, uPlaneSize, uTex1Size);
    vec2 uv2 = containUv(distortedUv, uPlaneSize, uTex2Size);

    vec4 t1 = sampleContained(uTexture1, uv1);
    vec4 t2 = sampleContained(uTexture2, uv2);

    vec4 blended = mix(t1, t2, smoothstep(0.0, 1.0, uDispFactor));

    float edgeGlow = smoothstep(0.35, 0.0, dist) * 0.06 * uHover;
    blended.rgb += vec3(1.0, 0.42, 0.31) * edgeGlow;

    gl_FragColor = blended;
  }
`;

function ShaderPlane({ imageSrc, pointerRef, isHovered, onReady }) {
  const { viewport } = useThree();
  const materialRef = useRef(null);
  const currentSrcRef = useRef(null);
  const targetDispRef = useRef(0);
  const pendingTexRef = useRef(null);

  const loader = useMemo(() => new THREE.TextureLoader(), []);
  const fallbackTex = useMemo(() => {
    const data = new Uint8Array([8, 8, 10, 255]);
    const tex = new THREE.DataTexture(data, 1, 1);
    tex.needsUpdate = true;
    return tex;
  }, []);

  const uniforms = useMemo(
    () => ({
      uTexture1: { value: fallbackTex },
      uTexture2: { value: fallbackTex },
      uDispFactor: { value: 0 },
      uHover: { value: 0 },
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uPlaneSize: { value: new THREE.Vector2(16, 10) },
      uTex1Size: { value: new THREE.Vector2(16, 10) },
      uTex2Size: { value: new THREE.Vector2(16, 10) },
    }),
    [fallbackTex]
  );

  useEffect(() => {
    return () => {
      fallbackTex.dispose();
    };
  }, [fallbackTex]);

  useEffect(() => {
    let mounted = true;
    loader.load(imageSrc, (tex) => {
      if (!mounted) return;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      // Pass raw sRGB values straight through the unlit ShaderMaterial without double-darkening
      tex.colorSpace = THREE.NoColorSpace;
      tex.needsUpdate = true;

      const w = tex.image?.width || 16;
      const h = tex.image?.height || 10;

      const mat = materialRef.current;
      if (!mat) {
        pendingTexRef.current = { tex, w, h, src: imageSrc };
        return;
      }

      const u = mat.uniforms;
      if (!currentSrcRef.current) {
        u.uTexture1.value = tex;
        u.uTexture2.value = tex;
        u.uTex1Size.value.set(w, h);
        u.uTex2Size.value.set(w, h);
        currentSrcRef.current = imageSrc;
        onReady();
      } else if (currentSrcRef.current !== imageSrc) {
        u.uTexture2.value = tex;
        u.uTex2Size.value.set(w, h);
        targetDispRef.current = 1;
        currentSrcRef.current = imageSrc;
      }
    });
    return () => {
      mounted = false;
    };
  }, [imageSrc, loader, onReady]);

  useFrame((state, delta) => {
    const mat = materialRef.current;
    if (!mat) return;
    const u = mat.uniforms;

    if (pendingTexRef.current) {
      const { tex, w, h, src } = pendingTexRef.current;
      u.uTexture1.value = tex;
      u.uTexture2.value = tex;
      u.uTex1Size.value.set(w, h);
      u.uTex2Size.value.set(w, h);
      currentSrcRef.current = src;
      pendingTexRef.current = null;
      onReady();
    }

    u.uTime.value = state.clock.getElapsedTime();
    u.uPlaneSize.value.set(viewport.width, viewport.height);
    u.uHover.value = THREE.MathUtils.lerp(
      u.uHover.value,
      isHovered.current ? 1 : 0,
      0.08
    );
    u.uMouse.value.lerp(pointerRef.current, 0.12);

    if (targetDispRef.current === 1) {
      u.uDispFactor.value = Math.min(1, u.uDispFactor.value + delta * 2.2);
      if (u.uDispFactor.value >= 1) {
        u.uTexture1.value = u.uTexture2.value;
        u.uTex1Size.value.copy(u.uTex2Size.value);
        u.uDispFactor.value = 0;
        targetDispRef.current = 0;
      }
    }
  });

  return (
    <mesh scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1, 1, 1]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        uniforms={uniforms}
        toneMapped={false}
      />
    </mesh>
  );
}

export default function LiquidImageShader({ imageSrc, alt, inView }) {
  const pointerRef = useRef(new THREE.Vector2(0.5, 0.5));
  const isHovered = useRef(false);
  const [ready, setReady] = useState(false);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current.set(
      (e.clientX - rect.left) / rect.width,
      1 - (e.clientY - rect.top) / rect.height
    );
  };

  return (
    <div
      className="liquid-shader-canvas"
      onPointerEnter={() => {
        isHovered.current = true;
      }}
      onPointerLeave={() => {
        isHovered.current = false;
      }}
      onPointerMove={handlePointerMove}
    >
      <img
        src={imageSrc}
        alt={alt}
        className={`case-img liquid-base-img ${ready ? 'is-shader-ready' : ''}`}
      />
      <div className={`liquid-webgl-overlay ${ready ? 'is-visible' : ''}`}>
        <Canvas
          dpr={[1, 1.5]}
          orthographic
          camera={{ zoom: 100, position: [0, 0, 5] }}
          frameloop={inView ? 'always' : 'never'}
          gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
        >
          <ShaderPlane
            imageSrc={imageSrc}
            pointerRef={pointerRef}
            isHovered={isHovered}
            onReady={() => setReady(true)}
          />
        </Canvas>
      </div>
    </div>
  );
}
