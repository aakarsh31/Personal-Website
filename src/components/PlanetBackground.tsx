import { useEffect, useRef } from "react";

interface Spore {
  x: number; y: number;
  r: number; alpha: number;
  speed: number; drift: number;
  color: [number, number, number];
  phase: number; pulse: number;
}

const PlanetBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let W = 0, H = 0;
    let spores: Spore[] = [];
    let frame = 0;

    // NMS bioluminescent palette
    const palette: [number, number, number][] = [
      [86, 255, 214],   // teal
      [255, 110, 247],  // magenta
      [255, 190, 60],   // amber
      [180, 120, 255],  // violet
      [160, 255, 184],  // mint
      [255, 157, 226],  // pink
    ];

    const initSpores = () => {
      spores = [];
      for (let i = 0; i < 140; i++) {
        spores.push({
          x: Math.random() * W,
          y: Math.random() * H,
          r: 0.8 + Math.random() * 2.0,
          alpha: 0.07 + Math.random() * 0.32,
          speed: 0.1 + Math.random() * 0.3,
          drift: (Math.random() - 0.5) * 0.16,
          color: palette[Math.floor(Math.random() * palette.length)],
          phase: Math.random() * Math.PI * 2,
          pulse: 0.004 + Math.random() * 0.009,
        });
      }
    };

    const resize = () => {
      const dpr = Math.min(devicePixelRatio, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initSpores();
    };

    const draw = () => {
      frame++;
      ctx.clearRect(0, 0, W, H);

      // Deep planet-night background
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0,    "#0a0618");
      bg.addColorStop(0.4,  "#0f0825");
      bg.addColorStop(0.7,  "#130830");
      bg.addColorStop(1,    "#0a0618");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Atmospheric color blooms
      const blooms: [number, number, number, number, number, number, number][] = [
        [W * 0.12, 0,        W * 0.55, 255, 110, 247, 0.07],
        [W * 0.82, H * 0.28, W * 0.5,   86, 255, 214, 0.06],
        [W * 0.5,  H,        W * 0.65, 180, 120, 255, 0.08],
        [W * 0.05, H * 0.6,  W * 0.4,  255, 190,  60, 0.04],
      ];
      blooms.forEach(([cx, cy, radius, r, g, b, a]) => {
        const grd = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
        grd.addColorStop(0, `rgba(${r},${g},${b},${a})`);
        grd.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = grd;
        ctx.fillRect(0, 0, W, H);
      });

      // Floating bioluminescent spores
      spores.forEach((s) => {
        s.y -= s.speed;
        s.x += s.drift;
        if (s.y < -10) { s.y = H + 10; s.x = Math.random() * W; }
        if (s.x < -10) s.x = W + 10;
        if (s.x > W + 10) s.x = -10;

        const pulse = Math.sin(frame * s.pulse + s.phase);
        const a = s.alpha * (0.55 + 0.45 * pulse);
        const [r, g, b] = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * (1 + 0.25 * pulse), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r},${g},${b},${a})`;
        ctx.fill();
      });

      animRef.current = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    animRef.current = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animRef.current);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 z-0" />;
};

export default PlanetBackground;
