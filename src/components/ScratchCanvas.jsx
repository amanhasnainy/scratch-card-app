import React, { useEffect, useRef } from "react";

/**
 * Props:
 *  - onReveal: () => void
 *  - scratchColor: string (CSS color for overlay; default: silver)
 *  - revealThreshold: number (0..1 fraction of pixels to clear to auto-reveal)
 */
export default function ScratchCanvas({
  onReveal = () => {},
  scratchColor = "#bdbdbd",
  revealThreshold = 0.25,
}) {
  const canvasRef = useRef(null);
  const drawingRef = useRef(false);
  const lastRef = useRef(null);
  const revealedRef = useRef(false);
  const rafRef = useRef(null);

  // Setup canvas size & overlay
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const setup = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;

      // Set device pixels
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);

      // Map drawing operations to CSS pixels by setting transform
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Fill overlay
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = scratchColor;
      ctx.fillRect(0, 0, rect.width, rect.height);

      // subtle glossy lines for texture
      ctx.strokeStyle = "rgba(255,255,255,0.18)";
      ctx.lineWidth = 1;
      for (let i = -rect.height; i < rect.width; i += 12) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i + rect.height, rect.height);
        ctx.stroke();
      }
    };

    setup();
    window.addEventListener("resize", setup);
    return () => {
      window.removeEventListener("resize", setup);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [scratchColor]);

  // Helpers
  const getPos = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const clientX = (e.clientX ?? e.touches?.[0]?.clientX);
    const clientY = (e.clientY ?? e.touches?.[0]?.clientY);
    return { x: clientX - rect.left, y: clientY - rect.top };
  };

  const drawErase = (ctx, x, y, radius = 34) => {
    // soft radial erase
    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    const g = ctx.createRadialGradient(x, y, radius * 0.12, x, y, radius);
    g.addColorStop(0, "rgba(0,0,0,1)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  const strokeBetween = (ctx, x1, y1, x2, y2) => {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const dist = Math.hypot(dx, dy);
    const step = 6; // lower -> smoother but more CPU; 6 is a good compromise
    const steps = Math.max(1, Math.floor(dist / step));
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = x1 + dx * t;
      const y = y1 + dy * t;
      drawErase(ctx, x, y, 34);
    }
  };

  const checkReveal = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    // Read device pixels (canvas.width/height are device pixels)
    const img = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = img.data;
    let cleared = 0;
    // alpha is every 4th starting at index 3
    for (let i = 3; i < data.length; i += 4) {
      if (data[i] === 0) cleared++;
    }
    const total = img.width * img.height;
    return cleared / total;
  };

  // Event handlers
  const handlePointerDown = (e) => {
    const canvas = canvasRef.current;
    if (!canvas || revealedRef.current) return;
    canvas.setPointerCapture?.(e.pointerId);
    drawingRef.current = true;
    lastRef.current = getPos(e);
    const ctx = canvas.getContext("2d");
    const p = lastRef.current;
    // immediate mark
    drawErase(ctx, p.x, p.y, 34);
  };

  const handlePointerMove = (e) => {
    if (!drawingRef.current || revealedRef.current) return;
    e.preventDefault();
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const pos = getPos(e);
    const last = lastRef.current || pos;
    strokeBetween(ctx, last.x, last.y, pos.x, pos.y);
    lastRef.current = pos;

    // throttle reveal check with rAF
    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        try {
          const frac = checkReveal();
          if (frac >= revealThreshold) {
            revealedRef.current = true;
            // clear overlay to avoid leftover artifacts
            // use destination-out fillRect to remove entire overlay
            ctx.save();
            ctx.globalCompositeOperation = "destination-out";
            const rect = canvas.getBoundingClientRect();
            ctx.fillStyle = "rgba(0,0,0,1)";
            ctx.fillRect(0, 0, rect.width, rect.height);
            ctx.restore();
            // call onReveal once
            onReveal();
          }
        } catch (err) {
          // reading imageData can throw if tainted (shouldn't happen) — ignore
          // console.warn(err);
        }
      });
    }
  };

  const handlePointerUp = (e) => {
    const canvas = canvasRef.current;
    if (canvas) {
      try {
        canvas.releasePointerCapture?.(e.pointerId);
      } catch {}
    }
    drawingRef.current = false;
    lastRef.current = null;
  };

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerLeave={handlePointerUp}
      style={{ touchAction: "none", WebkitTapHighlightColor: "transparent" }}
    />
  );
}
