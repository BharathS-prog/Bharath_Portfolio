import React, { useEffect, useRef } from 'react';

interface NeuralNode {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  tone: number;
}

interface ProjectedNode {
  sx: number;
  sy: number;
  scale: number;
  tone: number;
}

const WORLD_LIMIT = 1.25;
const CONNECT_DISTANCE = 0.78;
const CAMERA_DISTANCE = 2.6;
const FOCAL_LENGTH = 2.6;

/**
 * Lightweight 3D-perspective neural particle field.
 * HTML5 Canvas + requestAnimationFrame, no WebGL, no external libraries.
 * Pauses completely when prefers-reduced-motion is set (renders one static frame).
 */
export const NeuralBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;
    let theme: 'light' | 'dark' =
      document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';

    let width = 0;
    let height = 0;
    let nodes: NeuralNode[] = [];
    let rafId = 0;
    let lastTime = 0;
    let running = false;
    let scrollY = window.scrollY;

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const createNodes = () => {
      const count = width < 600 ? 30 : width < 1024 ? 44 : 60;
      nodes = Array.from({ length: count }, () => ({
        x: (Math.random() * 2 - 1) * WORLD_LIMIT,
        y: (Math.random() * 2 - 1) * WORLD_LIMIT,
        z: Math.random() * 2 - 1,
        vx: (Math.random() - 0.5) * 0.00016,
        vy: (Math.random() - 0.5) * 0.00016,
        vz: (Math.random() - 0.5) * 0.00012,
        tone: Math.random(),
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const spread = Math.min(width, height) * 0.5;
      const yaw = pointer.x * 0.24 + scrollY * 0.00012;
      const pitch = pointer.y * 0.16 + Math.sin(scrollY * 0.0012) * 0.05;
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);

      const projected: ProjectedNode[] = [];

      for (const n of nodes) {
        const rx = n.x * cosY - n.z * sinY;
        const rz = n.x * sinY + n.z * cosY;
        const ry = n.y * cosP - rz * sinP;
        const rz2 = n.y * sinP + rz * cosP;
        const zc = rz2 + CAMERA_DISTANCE;

        if (zc <= 0.4) {
          projected.push({ sx: -9999, sy: -9999, scale: 0, tone: n.tone });
          continue;
        }

        const scale = FOCAL_LENGTH / zc;
        projected.push({
          sx: cx + rx * spread * scale,
          sy: cy + ry * spread * scale,
          scale,
          tone: n.tone,
        });
      }

      // Neural connections (3D distance based)
      ctx.lineWidth = 1;
      const maxDistSq = CONNECT_DISTANCE * CONNECT_DISTANCE;

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        const pa = projected[i];
        if (pa.scale === 0) continue;

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const pb = projected[j];
          if (pb.scale === 0) continue;

          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dz = a.z - b.z;
          const distSq = dx * dx + dy * dy + dz * dz;
          if (distSq > maxDistSq) continue;

          const proximity = 1 - Math.sqrt(distSq) / CONNECT_DISTANCE;
          const depthFade = Math.min(1, (pa.scale + pb.scale) * 0.48);
          const alpha = proximity * proximity * depthFade;
          if (alpha < 0.01) continue;

          if (theme === 'light') {
            ctx.strokeStyle = `rgba(37, 99, 235, ${(0.14 * alpha).toFixed(3)})`;
          } else {
            const rgb = (a.tone + b.tone) / 2 > 0.5 ? '129, 140, 248' : '34, 211, 238';
            ctx.strokeStyle = `rgba(${rgb}, ${(0.34 * alpha).toFixed(3)})`;
          }

          ctx.beginPath();
          ctx.moveTo(pa.sx, pa.sy);
          ctx.lineTo(pb.sx, pb.sy);
          ctx.stroke();
        }
      }

      // Nodes
      const useGlow = theme === 'dark' && width >= 768;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const p = projected[i];
        if (p.scale === 0) continue;

        const radius = Math.max(0.7, 2.1 * p.scale * (n.tone > 0.5 ? 1 : 0.8));

        if (theme === 'light') {
          ctx.fillStyle = `rgba(37, 99, 235, ${(0.14 + p.scale * 0.06).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, radius, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = 'rgba(37, 99, 235, 0.28)';
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, Math.max(0.5, radius * 0.45), 0, Math.PI * 2);
          ctx.fill();
        } else {
          const rgb = n.tone > 0.5 ? '129, 140, 248' : '34, 211, 238';
          const alpha = Math.min(1, 0.45 + p.scale * 0.32);

          if (useGlow) {
            ctx.shadowColor = `rgba(${rgb}, 0.85)`;
            ctx.shadowBlur = 10 * p.scale;
          }

          ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, radius, 0, Math.PI * 2);
          ctx.fill();

          if (useGlow) {
            ctx.shadowBlur = 0;
            ctx.shadowColor = 'transparent';
          }
        }
      }
    };

    const update = (dt: number) => {
      for (const n of nodes) {
        n.x += n.vx * dt;
        n.y += n.vy * dt;
        n.z += n.vz * dt;

        if (n.x > WORLD_LIMIT) n.x = -WORLD_LIMIT;
        else if (n.x < -WORLD_LIMIT) n.x = WORLD_LIMIT;
        if (n.y > WORLD_LIMIT) n.y = -WORLD_LIMIT;
        else if (n.y < -WORLD_LIMIT) n.y = WORLD_LIMIT;
        if (n.z > 1) n.z = -1;
        else if (n.z < -1) n.z = 1;
      }

      const ease = Math.min(1, dt * 0.0035);
      pointer.x += (pointer.tx - pointer.x) * ease;
      pointer.y += (pointer.ty - pointer.y) * ease;
    };

    const frame = (now: number) => {
      if (!running) return;
      const dt = Math.min(48, now - lastTime || 16);
      lastTime = now;
      update(dt);
      draw();
      rafId = requestAnimationFrame(frame);
    };

    const start = () => {
      if (running || reducedMotion) return;
      running = true;
      lastTime = performance.now();
      rafId = requestAnimationFrame(frame);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(rafId);
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (nodes.length === 0) createNodes();
      if (reducedMotion) draw();
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (width === 0 || height === 0) return;
      pointer.tx = (event.clientX / width) * 2 - 1;
      pointer.ty = (event.clientY / height) * 2 - 1;
    };

    const handleScroll = () => {
      scrollY = window.scrollY;
    };

    const handleVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      if (reducedMotion) {
        stop();
        draw();
      } else {
        start();
      }
    };

    const handleThemeChange = () => {
      theme = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      if (reducedMotion) draw();
    };

    const themeObserver = new MutationObserver(handleThemeChange);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    resize();

    if (reducedMotion) {
      draw();
    } else {
      start();
    }

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      stop();
      themeObserver.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('visibilitychange', handleVisibility);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="neural-bg" aria-hidden="true" />;
};

export default NeuralBackground;
