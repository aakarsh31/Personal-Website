import { useEffect, useRef } from "react";

interface MeshNode {
  x: number; y: number; baseX: number; baseY: number;
  radius: number; phase: number; driftSpeed: number; driftRadius: number;
}
interface Edge { a: number; b: number; }
interface Streak {
  edgeIdx: number; t: number; speed: number;
  length: number; alpha: number;
}

function clamp(v: number, lo: number, hi: number) { return Math.max(lo, Math.min(hi, v)); }
function lerp(a: number, b: number, t: number) { return a + (b - a) * t; }

const NeuralMesh = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef(0);
  const mouseRef = useRef({ x: -1, y: -1, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let W = 0, H = 0;
    let seed = 77;
    const rand = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };

    const NODE_COUNT = 150;
    const EDGE_DIST = 0.1;
    const nodes: MeshNode[] = [];
    const edges: Edge[] = [];

    for (let i = 0; i < NODE_COUNT; i++) {
      const cx = 0.5 + (rand() - 0.5) * 0.7 + (rand() - 0.5) * 0.3;
      const cy = rand();
      nodes.push({ x: cx, y: cy, baseX: cx, baseY: cy, radius: 1 + rand() * 1.8,
        phase: rand() * Math.PI * 2, driftSpeed: 0.0003 + rand() * 0.0008, driftRadius: 0.003 + rand() * 0.008 });
    }

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].baseX - nodes[j].baseX;
        const dy = (nodes[i].baseY - nodes[j].baseY) * 1.6;
        if (Math.sqrt(dx * dx + dy * dy) < EDGE_DIST && rand() < 0.45) edges.push({ a: i, b: j });
      }
    }

    const streaks: Streak[] = [];
    let frameCount = 0;

    const resize = () => {
      const dpr = Math.min(devicePixelRatio, 2);
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.style.width = `${W}px`; canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMouseMove = (e: MouseEvent) => { mouseRef.current = { x: e.clientX / W, y: e.clientY / H, active: true }; };
    const onMouseLeave = () => { mouseRef.current.active = false; };
    const onTouchMove = (e: TouchEvent) => { const t = e.touches[0]; mouseRef.current = { x: t.clientX / W, y: t.clientY / H, active: true }; };
    const onTouchEnd = () => { mouseRef.current.active = false; };

    const animate = () => {
      frameCount++;
      const time = frameCount * 0.016;
      const mouse = mouseRef.current;
      const MOUSE_R = 0.08, MOUSE_F = 0.025;

      // Spawn streaks randomly across the entire mesh — constant subtle activity
      if (frameCount % 12 === 0 && streaks.length < 25) {
        const edgeIdx = Math.floor(Math.random() * edges.length);
        streaks.push({
          edgeIdx,
          t: -Math.random() * 0.1,
          speed: 0.006 + Math.random() * 0.01,
          length: 0.15 + Math.random() * 0.2,
          alpha: 0.25 + Math.random() * 0.3,
        });
      }

      // Update nodes
      nodes.forEach(n => {
        let tx = n.baseX + Math.sin(time * n.driftSpeed * 60 + n.phase) * n.driftRadius;
        let ty = n.baseY + Math.cos(time * n.driftSpeed * 40 + n.phase * 1.3) * n.driftRadius * 0.6;
        if (mouse.active) {
          const dx = tx - mouse.x, dy = ty - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < MOUSE_R && dist > 0.001) {
            const force = (1 - dist / MOUSE_R) * MOUSE_F;
            tx += (dx / dist) * force; ty += (dy / dist) * force;
          }
        }
        n.x += (tx - n.x) * 0.12; n.y += (ty - n.y) * 0.12;
      });

      // Update streaks
      for (let i = streaks.length - 1; i >= 0; i--) {
        const s = streaks[i]; s.t += s.speed;
        if (s.t > 1.1) s.alpha -= 0.03;
        if (s.alpha <= 0 || s.t > 1.4) streaks.splice(i, 1);
      }

      ctx.clearRect(0, 0, W, H);

      // Background
      const bgGrd = ctx.createLinearGradient(0, 0, 0, H);
      bgGrd.addColorStop(0, "hsl(265 50% 5%)"); bgGrd.addColorStop(0.5, "hsl(270 40% 3.5%)"); bgGrd.addColorStop(1, "hsl(260 55% 3%)");
      ctx.fillStyle = bgGrd; ctx.fillRect(0, 0, W, H);

      // Scanlines
      ctx.fillStyle = "rgba(0,0,0,0.025)";
      for (let y = 0; y < H; y += 3) ctx.fillRect(0, y, W, 1);

      // Mouse glow
      if (mouse.active) {
        const mx = mouse.x * W, my = mouse.y * H;
        const grd = ctx.createRadialGradient(mx, my, 0, mx, my, MOUSE_R * W);
        grd.addColorStop(0, "hsla(330, 100%, 60%, 0.03)"); grd.addColorStop(1, "rgba(0,0,0,0)");
        ctx.beginPath(); ctx.arc(mx, my, MOUSE_R * W, 0, Math.PI * 2); ctx.fillStyle = grd; ctx.fill();
      }

      // Edges — constant subtle visibility everywhere
      edges.forEach(e => {
        const na = nodes[e.a], nb = nodes[e.b];
        const ax = na.x * W, ay = na.y * H, bx = nb.x * W, by = nb.y * H;
        if ((ax < -100 && bx < -100) || (ax > W + 100 && bx > W + 100)) return;
        ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by);
        ctx.strokeStyle = "hsla(270, 35%, 50%, 0.06)";
        ctx.lineWidth = 0.5; ctx.stroke();
      });

      // Streaks
      streaks.forEach(s => {
        const e = edges[s.edgeIdx]; if (!e) return;
        const na = nodes[e.a], nb = nodes[e.b];
        const tH = clamp(s.t, 0, 1), tT = clamp(s.t - s.length, 0, 1);
        const hx = lerp(na.x, nb.x, tH) * W, hy = lerp(na.y, nb.y, tH) * H;
        const tx = lerp(na.x, nb.x, tT) * W, ty = lerp(na.y, nb.y, tT) * H;
        const hHue = lerp(330, 185, tH);
        const tHue = lerp(330, 185, tT);
        const grad = ctx.createLinearGradient(tx, ty, hx, hy);
        grad.addColorStop(0, `hsla(${tHue}, 100%, 60%, 0)`);
        grad.addColorStop(0.3, `hsla(${lerp(tHue, hHue, 0.3)}, 100%, 60%, ${s.alpha * 0.3})`);
        grad.addColorStop(1, `hsla(${hHue}, 100%, 65%, ${s.alpha * 0.7})`);
        ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(hx, hy); ctx.strokeStyle = grad; ctx.lineWidth = 1.2; ctx.stroke();
        ctx.beginPath(); ctx.arc(hx, hy, 1.2, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${hHue}, 100%, 80%, ${s.alpha * 0.6})`; ctx.fill();
      });

      // Nodes — light up when a streak touches them
      // First, compute which nodes are "active" from nearby streaks
      const nodeGlow = new Float32Array(nodes.length);
      streaks.forEach(s => {
        const e = edges[s.edgeIdx]; if (!e) return;
        const t = clamp(s.t, 0, 1);
        // Light up source node when streak is near start
        if (t < 0.25) nodeGlow[e.a] = Math.max(nodeGlow[e.a], s.alpha * (1 - t / 0.25));
        // Light up target node when streak is near end
        if (t > 0.75) nodeGlow[e.b] = Math.max(nodeGlow[e.b], s.alpha * ((t - 0.75) / 0.25));
      });

      nodes.forEach((n, i) => {
        const sx = n.x * W, sy = n.y * H;
        if (sx < -50 || sx > W + 50 || sy < -50 || sy > H + 50) return;
        const glow = nodeGlow[i];
        const pulse = 0.05 + Math.sin(time * 0.8 + n.phase) * 0.03;
        const baseAlpha = 0.15 + pulse;
        const activeAlpha = baseAlpha + glow * 0.6;
        const r = n.radius * (1 + glow * 0.5);

        // Glow halo when receiving signal
        if (glow > 0.05) {
          const glowR = r + 4 + glow * 8;
          const hue = lerp(270, 330, glow);
          const grd = ctx.createRadialGradient(sx, sy, 0, sx, sy, glowR);
          grd.addColorStop(0, `hsla(${hue}, 90%, 60%, ${glow * 0.35})`);
          grd.addColorStop(1, "rgba(0,0,0,0)");
          ctx.beginPath(); ctx.arc(sx, sy, glowR, 0, Math.PI * 2); ctx.fillStyle = grd; ctx.fill();
        }

        // Core dot
        const hue = lerp(270, 330, glow);
        ctx.beginPath(); ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${hue}, ${45 + glow * 55}%, ${50 + glow * 15}%, ${activeAlpha})`;
        ctx.fill();
      });

      animRef.current = requestAnimationFrame(animate);
    };

    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("touchmove", onTouchMove, { passive: true });
    document.addEventListener("touchend", onTouchEnd);
    animRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resize);
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("touchmove", onTouchMove);
      document.removeEventListener("touchend", onTouchEnd);
      cancelAnimationFrame(animRef.current);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 z-0" />;
};

export default NeuralMesh;
