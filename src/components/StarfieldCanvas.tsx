import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  r: number;
  alpha: number;
  twinkleSpeed: number;
  vx: number;
  vy: number;
  hue: 'white' | 'cyan' | 'violet';
}

export function StarfieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const starCount = Math.min(180, Math.floor((width * height) / 10500));
    const stars: Star[] = Array.from({ length: starCount }, (_, i) => {
      const hueRoll = i % 11;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.45 + 0.35,
        alpha: Math.random() * 0.65 + 0.2,
        twinkleSpeed: Math.random() * 0.015 + 0.004,
        vx: (Math.random() - 0.5) * 0.08,
        vy: -(Math.random() * 0.14 + 0.03),
        hue: hueRoll === 0 ? 'cyan' : hueRoll === 1 ? 'violet' : 'white',
      };
    });

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        if (s.hue === 'cyan') {
          ctx.fillStyle = `rgba(34, 211, 238, ${s.alpha})`;
        } else if (s.hue === 'violet') {
          ctx.fillStyle = `rgba(167, 139, 250, ${s.alpha * 0.9})`;
        } else {
          ctx.fillStyle = `rgba(226, 232, 240, ${s.alpha * 0.85})`;
        }
        ctx.fill();
      }
    };

    if (reducedMotion) {
      drawStatic();
      const onResize = () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        drawStatic();
      };
      window.addEventListener('resize', onResize);
      return () => window.removeEventListener('resize', onResize);
    }

    let rafId = 0;
    let tick = 0;

    const render = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      for (const s of stars) {
        s.x += s.vx;
        s.y += s.vy;

        if (s.y < -4) {
          s.y = height + 4;
          s.x = Math.random() * width;
        }
        if (s.x < -4) s.x = width + 4;
        if (s.x > width + 4) s.x = -4;

        const twinkle = Math.sin(tick * s.twinkleSpeed + s.x) * 0.22;
        const opacity = Math.min(0.95, Math.max(0.12, s.alpha + twinkle));

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        if (s.hue === 'cyan') {
          ctx.fillStyle = `rgba(34, 211, 238, ${opacity})`;
        } else if (s.hue === 'violet') {
          ctx.fillStyle = `rgba(167, 139, 250, ${opacity * 0.9})`;
        } else {
          ctx.fillStyle = `rgba(226, 232, 240, ${opacity * 0.85})`;
        }
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Subtle deep-space ambient radial gradients */}
      <div className="absolute -top-48 left-1/4 h-[540px] w-[540px] rounded-full bg-cyan-500/[0.06] blur-[140px]" />
      <div className="absolute top-1/3 -right-32 h-[480px] w-[480px] rounded-full bg-violet-600/[0.07] blur-[150px]" />
      <div className="absolute -bottom-40 left-1/3 h-[420px] w-[420px] rounded-full bg-blue-600/[0.06] blur-[140px]" />
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
