import React, { useEffect, useRef } from 'react';

const DUMMY_CODE_SNIPPETS = [
  "01001001 01101110 01110100 01100101 01101100 01101100 01101001 01100111 01100011 01100101",
  "function computeMatrix(x, y, z) { return (x * 0x1f + y * 0x3d + z) ^ 0xff; }",
  "const calculateDistance = (a, b) => Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.y - b.y, 2));",
  "if (node.isLeaf) { processBuffer(node.value); return node.next; }",
  "struct QuantumNode { float amplitude; uint32_t frequency; bool active; };",
  "<g transform='translate(50, 50)'><circle r='40' stroke='cyan' strokeWidth='2' /></g>",
  "std::vector<uint64_t> buffer = parseStreamData(rawInput, 1024);",
  "for (let i = 0; i < 256; i++) { hash = (hash << 5) - hash + i; }",
  "import { useEffect, useState, useRef } from 'react';",
  "SELECT id, hash_key, created_at FROM system_logs WHERE status = 200;",
  "void processInterrupt() { volatile uint8_t state = READ_REG(); }",
  "export default function RenderPipeline({ nodes, edges }) { return <Canvas /> }"
];

export const LiveCodeRainBg = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    let animationFrameId;
    let lastFrameTime = 0;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const fontSize = 14;
    const colSpacing = window.innerWidth < 768 ? 220 : 185;
    const columnsCount = Math.floor(canvas.width / colSpacing) + 2;

    const darkColors = ['#00f0ff', '#38bdf8', '#a855f7', '#ec4899', '#00ffa3', '#fbbf24', '#3b82f6'];
    const lightColors = ['#0284c7', '#7c3aed', '#059669', '#db2777', '#d97706', '#2563eb', '#0891b2'];

    const columns = Array.from({ length: columnsCount }).map((_, i) => ({
      x: (i * colSpacing) + 15,
      y: Math.random() * canvas.height,
      speed: 1.1 + Math.random() * 1.1,
      snippetIndex: Math.floor(Math.random() * DUMMY_CODE_SNIPPETS.length),
      charIndex: Math.floor(Math.random() * 20),
      colorIndex: i % darkColors.length,
      opacity: 0.55 + Math.random() * 0.25
    }));

    const render = (now) => {
      animationFrameId = requestAnimationFrame(render);
      if (document.hidden || now - lastFrameTime < 42) return; // ~24fps smooth & low CPU
      lastFrameTime = now;

      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      const activeColors = isLight ? lightColors : darkColors;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.font = `700 ${fontSize}px "JetBrains Mono", monospace`;

      for (let i = 0; i < columns.length; i++) {
        const col = columns[i];
        const fullSnippet = DUMMY_CODE_SNIPPETS[col.snippetIndex];
        col.charIndex += 0.34;

        if (col.charIndex >= fullSnippet.length) {
          col.charIndex = 0;
          col.snippetIndex = (col.snippetIndex + 1) % DUMMY_CODE_SNIPPETS.length;
          col.y = -30;
        }

        const visibleText = fullSnippet.substring(0, Math.floor(col.charIndex));
        ctx.fillStyle = activeColors[col.colorIndex];
        ctx.globalAlpha = isLight ? 0.65 : col.opacity;
        ctx.fillText(visibleText, col.x, col.y);

        col.y += col.speed;
        if (col.y > canvas.height + 40) {
          col.y = -30;
        }
      }
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="live-code-rain-canvas"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 0,
        opacity: 0.42
      }}
    />
  );
};
