import { useEffect, useRef } from "react";

const PIXEL = 4;

const renderPixels = (grid: number[][], palette: Record<number, string>) => {
  const rows = grid.length;
  const cols = grid[0].length;
  const rects: JSX.Element[] = [];
  grid.forEach((row, y) => {
    row.forEach((val, x) => {
      if (val === 0) return;
      rects.push(
        <rect key={`${x}-${y}`} x={x * PIXEL} y={y * PIXEL} width={PIXEL} height={PIXEL}
          fill={palette[val] || "#fff"} />
      );
    });
  });
  return (
    <svg viewBox={`0 0 ${cols * PIXEL} ${rows * PIXEL}`} xmlns="http://www.w3.org/2000/svg"
      style={{ imageRendering: "pixelated", width: "100%", height: "100%" }}>
      {rects}
    </svg>
  );
};

/* ── Heart with medical crosses — 13x11, slow 3D spin ── */
export const PixelBrain = () => {
  const palette: Record<number, string> = {
    1: "hsl(330 100% 60%)", 2: "hsl(185 100% 55%)",
    5: "hsl(330 100% 75%)", 6: "hsl(185 100% 75%)",
  };
  const grid = [
    [0,0,5,1,5,0,0,0,5,1,5,0,0],
    [0,1,1,5,1,1,0,1,1,5,1,1,0],
    [1,5,1,2,1,5,1,1,1,2,1,5,1],
    [1,1,2,6,2,1,1,1,2,6,2,1,1],
    [1,5,1,2,1,1,5,1,1,2,1,5,1],
    [0,1,1,5,1,1,1,1,1,5,1,1,0],
    [0,0,1,1,1,5,1,5,1,1,1,0,0],
    [0,0,0,1,1,1,1,1,1,1,0,0,0],
    [0,0,0,0,1,1,5,1,1,0,0,0,0],
    [0,0,0,0,0,1,1,1,0,0,0,0,0],
    [0,0,0,0,0,0,5,0,0,0,0,0,0],
  ];
  return (
    <div style={{ perspective: "600px", width: "100%", height: "100%" }}>
      <div style={{ animation: "pixelSpin 6s ease-in-out infinite", transformStyle: "preserve-3d", width: "100%", height: "100%" }}>
        {renderPixels(grid, palette)}
      </div>
    </div>
  );
};

/* ── RAG: Book stack with magnifying glass + beam — 13x13 square, float bob ── */
export const PixelRAG = () => {
  const palette: Record<number, string> = {
    1: "hsl(330 100% 60%)",  // pink book
    2: "hsl(185 100% 55%)",  // cyan book / magnifier
    3: "hsl(280 40% 50%)",   // purple book
    4: "hsl(280 30% 30%)",   // dark spine
    5: "hsl(330 100% 75%)",  // light pink page
    6: "hsl(185 100% 75%)",  // light cyan page
    7: "hsl(280 20% 80%)",   // light purple page
    8: "hsl(60 100% 55%)",   // yellow search beam
    9: "hsl(120 55% 50%)",   // green chat check
  };
  // 13x13 grid: stacked books left, magnifier top-right, beam diagonal, chat bottom-right
  const grid = [
    [0,0,0,0,0,0,0,0,0,2,2,2,0],
    [0,0,0,0,0,0,0,0,2,6,6,2,0],
    [0,0,2,2,2,2,2,2,0,2,2,0,0],
    [0,0,2,4,6,6,6,2,0,0,4,0,0],
    [0,0,2,2,2,2,2,2,0,8,0,0,0],
    [0,1,1,1,1,1,1,1,8,0,0,0,0],
    [0,1,4,5,5,5,5,1,0,0,0,0,0],
    [0,1,1,1,1,1,1,1,0,0,0,0,0],
    [3,3,3,3,3,3,3,3,0,0,0,0,0],
    [3,4,7,7,7,7,7,3,0,9,9,9,0],
    [3,3,3,3,3,3,3,3,0,9,7,9,0],
    [0,0,0,0,0,0,0,0,0,9,9,9,0],
    [0,0,0,0,0,0,0,0,0,0,9,0,0],
  ];
  return (
    <div style={{ animation: "pixelFloat 3s ease-in-out infinite", width: "100%", height: "100%" }}>
      {renderPixels(grid, palette)}
    </div>
  );
};

/* ── LangGraph: Skill tree — 13x13 square, node ping via canvas ── */
export const PixelAgents = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    const S = PIXEL;
    const GRID = 13;
    const SIZE = GRID * S;
    // 2x DPR for crispness
    canvas.width = SIZE * 2; canvas.height = SIZE * 2;
    ctx.setTransform(2, 0, 0, 2, 0, 0);

    // Node definitions on a 13x13 grid
    const nodesDef = [
      { x: 5, y: 0, w: 3, h: 2, c: "hsl(280,40%,50%)", ic: "hsl(45,100%,55%)", ix: 6, iy: 0 },  // root (gold)
      { x: 1, y: 4, w: 3, h: 2, c: "hsl(330,100%,60%)", ic: "hsl(330,100%,75%)", ix: 2, iy: 4 },  // left-1
      { x: 9, y: 4, w: 3, h: 2, c: "hsl(185,100%,55%)", ic: "hsl(185,100%,75%)", ix: 10, iy: 4 }, // right-1
      { x: 1, y: 7, w: 3, h: 2, c: "hsl(330,100%,60%)", ic: "hsl(330,100%,75%)", ix: 2, iy: 7 },  // left-2
      { x: 5, y: 7, w: 3, h: 2, c: "hsl(280,40%,50%)", ic: "white", ix: 6, iy: 7 },               // center
      { x: 9, y: 7, w: 3, h: 2, c: "hsl(185,100%,55%)", ic: "hsl(185,100%,75%)", ix: 10, iy: 7 }, // right-2
      { x: 3, y: 11, w: 3, h: 2, c: "hsl(330,100%,60%)", ic: "hsl(330,100%,75%)", ix: 4, iy: 11 },// bottom-left
      { x: 7, y: 11, w: 3, h: 2, c: "hsl(185,100%,55%)", ic: "hsl(185,100%,75%)", ix: 8, iy: 11 },// bottom-right
    ];
    const edgesDef = [
      { x: 6, y: 2, w: 1, h: 1 },  // root down
      { x: 4, y: 3, w: 5, h: 1 },  // horizontal bar
      { x: 3, y: 3, w: 1, h: 1 },  // left branch
      { x: 9, y: 3, w: 1, h: 1 },  // right branch
      { x: 2, y: 6, w: 1, h: 1 },  // left vertical
      { x: 10, y: 6, w: 1, h: 1 }, // right vertical
      { x: 4, y: 9, w: 1, h: 1 },  // bottom-left conn
      { x: 6, y: 9, w: 1, h: 1 },  // center down
      { x: 8, y: 9, w: 1, h: 1 },  // bottom-right conn
      { x: 4, y: 10, w: 5, h: 1 }, // bottom horizontal
    ];

    let pingNode = -1, pingAge = 0;
    const pingMax = 70;

    const draw = () => {
      pingAge++;
      if (pingAge > pingMax) { pingNode = Math.floor(Math.random() * nodesDef.length); pingAge = 0; }

      ctx.clearRect(0, 0, SIZE, SIZE);

      // Edges
      edgesDef.forEach(e => {
        ctx.fillStyle = "hsl(280,30%,30%)";
        ctx.fillRect(e.x * S, e.y * S, e.w * S, e.h * S);
      });

      // Nodes
      nodesDef.forEach((n, i) => {
        ctx.fillStyle = n.c;
        ctx.fillRect(n.x * S, n.y * S, n.w * S, n.h * S);
        ctx.fillStyle = n.ic;
        ctx.fillRect(n.ix * S, n.iy * S, S, S);

        // Ping ring
        if (i === pingNode && pingAge < pingMax) {
          const cx = (n.x + n.w / 2) * S;
          const cy = (n.y + n.h / 2) * S;
          const progress = pingAge / pingMax;
          for (let r = 1; r <= 3; r++) {
            const radius = n.w * S * (0.5 + progress * r * 0.8);
            const alpha = (1 - progress) * 0.4 / r;
            ctx.beginPath();
            ctx.arc(cx, cy, radius, 0, Math.PI * 2);
            ctx.strokeStyle = `hsla(185,100%,60%,${alpha})`;
            ctx.lineWidth = 1.5;
            ctx.stroke();
          }
        }
      });

      animRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  return (
    <div style={{ width: "100%", height: "100%" }}>
      <canvas ref={canvasRef} style={{ imageRendering: "pixelated", width: "100%", height: "100%" }} />
    </div>
  );
};
