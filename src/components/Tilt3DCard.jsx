import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export default function Tilt3DCard({
  children,
  className = '',
  maxTilt = 5,
  as = 'article',
  ...motionProps
}) {
  const cardRef = useRef(null);
  const [sheen, setSheen] = useState({ x: 50, y: 50, active: false });

  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const sx = useSpring(mx, { stiffness: 180, damping: 24 });
  const sy = useSpring(my, { stiffness: 180, damping: 24 });

  const rotateX = useTransform(sy, [-0.5, 0.5], [maxTilt, -maxTilt]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-maxTilt, maxTilt]);

  const handlePointerMove = (e) => {
    if (e.pointerType === 'touch') return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mx.set(nx);
    my.set(ny);
    setSheen({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  const handlePointerLeave = () => {
    mx.set(0);
    my.set(0);
    setSheen((prev) => ({ ...prev, active: false }));
  };

  const MotionTag = motion[as] || motion.article;

  return (
    <MotionTag
      ref={cardRef}
      className={`tilt-3d-card ${className}`}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1100,
        '--sheen-x': `${sheen.x}%`,
        '--sheen-y': `${sheen.y}%`,
        '--sheen-opacity': sheen.active ? 1 : 0,
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      {...motionProps}
    >
      {children}
      <div className="tilt-3d-sheen" aria-hidden="true" />
    </MotionTag>
  );
}
