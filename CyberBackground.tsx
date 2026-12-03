import { useEffect, useRef } from 'react';

const GRID_LINE = 'rgba(34, 211, 238, 0.22)';

export default function CyberBackground() {
  const worldRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const onMove = (e: MouseEvent) => {
      target.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMove, { passive: true });

    let raf: number;
    const tick = () => {
      current.current.x += (target.current.x - current.current.x) * 0.045;
      current.current.y += (target.current.y - current.current.y) * 0.045;
      const { x, y } = current.current;
      if (worldRef.current) {
        worldRef.current.style.transform = `rotateX(${4 - y * 2.2}deg) rotateY(${x * 2.4}deg)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-ink-950" />

      {/* 3D world: camera tilts with the mouse */}
      <div ref={worldRef} className="absolute inset-0 preserve-3d" style={{ perspective: '900px' }}>
        {/* Receding floor grid */}
        <div
          className="absolute left-1/2 top-[58%] h-[160%] w-[220%] -translate-x-1/2"
          style={{
            transform: 'rotateX(72deg)',
            transformOrigin: 'top center',
            backgroundImage: `linear-gradient(${GRID_LINE} 1px, transparent 1px), linear-gradient(90deg, ${GRID_LINE} 1px, transparent 1px)`,
            backgroundSize: '56px 56px',
            animation: 'gridmove 2.6s linear infinite',
            maskImage: 'linear-gradient(to bottom, black 30%, transparent 78%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 30%, transparent 78%)',
          }}
        />
        {/* Ceiling grid, fainter */}
        <div
          className="absolute left-1/2 top-[-10%] h-[70%] w-[200%] -translate-x-1/2 opacity-40"
          style={{
            transform: 'rotateX(-72deg)',
            transformOrigin: 'bottom center',
            backgroundImage:
              'linear-gradient(rgba(167, 139, 250, 0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(167, 139, 250, 0.18) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
            animation: 'gridmove 4s linear infinite',
            maskImage: 'linear-gradient(to bottom, transparent 20%, black 70%)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent 20%, black 70%)',
          }}
        />
        {/* Side walls for a corridor effect */}
        <div
          className="absolute -left-[6%] top-0 h-full w-[36%] opacity-50"
          style={{
            transform: 'rotateY(64deg)',
            backgroundImage:
              'linear-gradient(rgba(56, 189, 248, 0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(56, 189, 248, 0.16) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            maskImage: 'linear-gradient(to right, black 20%, transparent 85%)',
            WebkitMaskImage: 'linear-gradient(to right, black 20%, transparent 85%)',
          }}
        />
        <div
          className="absolute -right-[6%] top-0 h-full w-[36%] opacity-50"
          style={{
            transform: 'rotateY(-64deg)',
            backgroundImage:
              'linear-gradient(rgba(56, 189, 248, 0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(56, 189, 248, 0.16) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            maskImage: 'linear-gradient(to left, black 20%, transparent 85%)',
            WebkitMaskImage: 'linear-gradient(to left, black 20%, transparent 85%)',
          }}
        />
      </div>

      {/* Depth glow layers */}
      <div className="absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-cyan-500/15 blur-[120px] animate-pulse-glow" />
      <div className="absolute top-1/3 -right-32 h-96 w-96 rounded-full bg-violet-600/15 blur-[120px] animate-pulse-glow" style={{ animationDelay: '1.5s' }} />
      <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-sky-600/10 blur-[110px] animate-pulse-glow" style={{ animationDelay: '3s' }} />

      {/* Floating particles at various depths */}
      {Array.from({ length: 26 }, (_, i) => {
        const colors = ['#22d3ee', '#38bdf8', '#a78bfa'];
        const color = colors[i % colors.length];
        const size = 3 + (i % 4);
        return (
          <span
            key={i}
            className="absolute rounded-full animate-drift"
            style={{
              left: `${(i * 41 + 13) % 100}%`,
              top: `${(i * 29 + 7) % 100}%`,
              width: size,
              height: size,
              background: color,
              opacity: 0.45,
              boxShadow: `0 0 ${size * 3}px ${color}`,
              animationDelay: `${(i % 9) * 0.8}s`,
              animationDuration: `${6 + (i % 5)}s`,
            }}
          />
        );
      })}
    </div>
  );
}
