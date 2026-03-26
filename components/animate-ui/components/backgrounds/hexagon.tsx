'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export type HexagonBackgroundProps = React.ComponentProps<'div'> & {
  hexagonSize?: number;
  hexagonMargin?: number;
  glowRadius?: number;
  /** When set, grid is sized for this area instead of the window */
  gridWidth?: number;
  gridHeight?: number;
  /** @deprecated — no-op in canvas version */
  hexagonProps?: unknown;
};

// ── Colours — matched exactly to the original DOM version ────────────────────
//
//  DOM: container had `dark:bg-neutral-900` (#171717) that showed through
//       the gaps between hex <div>s.  The hex ::before (border ring) was
//       overridden to #020202 and the ::after (inner fill) to #0a0a0a.
//
//  Result: lighter gaps (#171717) → darker border rings (#020202)
//          → slightly-less-dark fill (#0a0a0a)
//
const GRID_BG    = '#171717'; // shows through gaps between outer hexes
const HEX_BORDER = '#020202'; // border ring of each hex
const HEX_FILL   = '#0a0a0a'; // inner fill of each hex
const GLOW       = [0, 255, 136] as const; // primary accent

// ── Geometry ─────────────────────────────────────────────────────────────────

/**
 * Adds a pointy-top hexagon sub-path to the CURRENT path (no beginPath).
 * Matches CSS clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)
 */
function traceHex(
  ctx: CanvasRenderingContext2D,
  cx: number, cy: number,
  w: number,  h: number,
) {
  const hw = w / 2, qh = h / 4;
  ctx.moveTo(cx,      cy - h / 2); // top
  ctx.lineTo(cx + hw, cy - qh);    // upper-right
  ctx.lineTo(cx + hw, cy + qh);    // lower-right
  ctx.lineTo(cx,      cy + h / 2); // bottom
  ctx.lineTo(cx - hw, cy + qh);    // lower-left
  ctx.lineTo(cx - hw, cy - qh);    // upper-left
  ctx.closePath();
}

/** Pre-computes hex centres organised by row: { centers, colsPerRow } */
function buildCenters(
  W: number, H: number,
  hexW: number, hexH: number,
  margin: number, rowStep: number,
): { centers: Float32Array; colsPerRow: number } {
  const step = hexW + margin;
  const visibleCols = Math.ceil(W / step) + 6; // visible + right buffer
  const colsPerRow  = visibleCols + 2;          // +2 for left buffer (col starts at -2)
  const rows = Math.ceil(H / rowStep) + 8;
  const buf: number[] = [];
  for (let row = -4; row < rows; row++) {
    // (row+1)%2===0 → even-index rows → shift right by half a step (matches DOM)
    const ox = (row + 1) % 2 === 0 ? step / 2 : 0;
    for (let col = -2; col < visibleCols; col++) {   // generates exactly colsPerRow hexes
      buf.push(col * step + hexW / 2 + ox, row * rowStep + hexH / 2);
    }
  }
  return { centers: new Float32Array(buf), colsPerRow };
}

/**
 * Row-by-row grid paint — exactly replicates the DOM z-order:
 *
 *   DOM renders each row after the previous, painting ::before then ::after
 *   for each hex.  A later row's ::before re-paints over an earlier row's
 *   ::after where the tip regions overlap, which is what makes the diagonal
 *   border rings visible.  Batching all inner hexes in one pass breaks this.
 *
 *  For each row (in order):
 *    outer hexes (#020202) — covers border rings + fill area
 *    inner hexes (#0a0a0a) — re-paints fill area on top
 *
 *  This way row N+1's outer pass correctly restores any border-ring pixels
 *  that row N's inner pass painted over in the tip overlap zone.
 *
 *  Final pixel layers (light → dark):
 *    #171717 gap  →  #020202 border ring  →  #0a0a0a fill
 */
function paintStaticGrid(
  ctx: CanvasRenderingContext2D,
  W: number, H: number,
  hexW: number, hexH: number,
  margin: number,
  centers: Float32Array,
  colsPerRow: number,
) {
  const iW = hexW - margin * 2;
  const iH = hexH - margin * 2;

  // Background
  ctx.fillStyle = GRID_BG;
  ctx.fillRect(0, 0, W, H);

  // Row-by-row: outer then inner — mirrors DOM z-order so each row's border
  // ring correctly paints over the previous row's fill in the tip overlap zone.
  const rowStride = colsPerRow * 2; // 2 floats (x,y) per hex
  const totalRows = centers.length / rowStride;

  for (let row = 0; row < totalRows; row++) {
    const base = row * rowStride;
    const end  = base + rowStride;

    ctx.fillStyle = HEX_BORDER;
    ctx.beginPath();
    for (let i = base; i < end; i += 2) traceHex(ctx, centers[i], centers[i + 1], hexW, hexH);
    ctx.fill();

    ctx.fillStyle = HEX_FILL;
    ctx.beginPath();
    for (let i = base; i < end; i += 2) traceHex(ctx, centers[i], centers[i + 1], iW, iH);
    ctx.fill();
  }
}

// ── Component ─────────────────────────────────────────────────────────────────

export function HexagonBackground({
  className,
  children,
  hexagonSize   = 75,
  hexagonMargin = 3,
  glowRadius    = 140,
  gridWidth,
  gridHeight,
  hexagonProps: _ignored,
  ...props
}: HexagonBackgroundProps) {
  const canvasRef    = React.useRef<HTMLCanvasElement>(null);
  const offscreenRef = React.useRef<HTMLCanvasElement | null>(null);
  const centersRef   = React.useRef<Float32Array>(new Float32Array(0));
  const mouseRef     = React.useRef<{ x: number; y: number } | null>(null);
  const rafRef       = React.useRef<number>(0);
  const dprRef       = React.useRef(1);

  // Geometry — identical formula to the DOM version
  const hexW    = hexagonSize;
  const hexH    = Math.round(hexagonSize * 1.1);
  const rowStep = hexH + Math.round(-36 - 0.275 * (hexagonSize - 100)) + hexagonMargin;

  // ── render ──────────────────────────────────────────────────────────────────

  const render = React.useCallback(() => {
    const canvas = canvasRef.current;
    const os     = offscreenRef.current;
    if (!canvas || !os) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 1. Blit pre-drawn static grid
    ctx.drawImage(os, 0, 0, canvas.width, canvas.height);

    // 2. Glow — paint the border ring (outer minus inner) of hexes near cursor.
    //    even-odd fill with two sub-paths creates the "ring" without touching
    //    the inner fill, so no artefacts on neighbouring hexes.
    const mouse = mouseRef.current;
    if (!mouse) return;

    const dpr     = dprRef.current;
    const centers = centersRef.current;
    const iW      = hexW - hexagonMargin * 2;
    const iH      = hexH - hexagonMargin * 2;
    const r2      = glowRadius * glowRadius;
    const [gr, gg, gb] = GLOW;

    ctx.save();
    ctx.scale(dpr, dpr); // work in CSS-pixel space (matches mouse.x/y and centers)
    ctx.fillStyle = `rgb(${gr},${gg},${gb})`;

    for (let i = 0; i < centers.length; i += 2) {
      const cx = centers[i], cy = centers[i + 1];
      const dx = cx - mouse.x, dy = cy - mouse.y;
      const d2 = dx * dx + dy * dy;
      if (d2 >= r2) continue;

      const t = 1 - Math.sqrt(d2) / glowRadius;
      ctx.globalAlpha = t * t * 0.70; // quadratic falloff → soft edge

      ctx.beginPath();
      traceHex(ctx, cx, cy, hexW, hexH); // outer path
      traceHex(ctx, cx, cy, iW,   iH);   // inner path  ← even-odd creates hole
      ctx.fill('evenodd');
    }

    ctx.globalAlpha = 1;
    ctx.restore();
  }, [hexW, hexH, hexagonMargin, glowRadius]);

  /** Schedule one RAF render; no-op if one is already pending. */
  const schedule = React.useCallback(() => {
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => { rafRef.current = 0; render(); });
  }, [render]);

  // ── setup / resize ───────────────────────────────────────────────────────────

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const setup = (W: number, H: number) => {
      // HiDPI: scale bitmap by devicePixelRatio (capped at 2 for performance)
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      dprRef.current = dpr;
      canvas.width  = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);

      const { centers, colsPerRow } = buildCenters(W, H, hexW, hexH, hexagonMargin, rowStep);
      centersRef.current = centers;

      // Draw static grid onto an offscreen canvas once per resize
      const os = document.createElement('canvas');
      os.width  = canvas.width;
      os.height = canvas.height;
      offscreenRef.current = os;

      const osCtx = os.getContext('2d');
      if (osCtx) {
        osCtx.scale(dpr, dpr); // draw in CSS-pixel coords (consistent with centers)
        paintStaticGrid(osCtx, W, H, hexW, hexH, hexagonMargin, centers, colsPerRow);
      }

      schedule();
    };

    const W = gridWidth  ?? window.innerWidth;
    const H = gridHeight ?? window.innerHeight;
    setup(W, H);

    if (!gridWidth || !gridHeight) {
      const onResize = () => setup(window.innerWidth, window.innerHeight);
      window.addEventListener('resize', onResize);
      return () => window.removeEventListener('resize', onResize);
    }
  }, [hexW, hexH, hexagonMargin, rowStep, gridWidth, gridHeight, schedule]);

  // ── mouse tracking ────────────────────────────────────────────────────────────

  React.useEffect(() => {
    // Static exports (banner / icon pages) don't need interaction
    if (gridWidth != null && gridHeight != null) return;

    const onMove  = (e: MouseEvent) => { mouseRef.current = { x: e.clientX, y: e.clientY }; schedule(); };
    const onLeave = () => { mouseRef.current = null; schedule(); };

    window.addEventListener('mousemove', onMove,  { passive: true });
    window.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    };
  }, [gridWidth, gridHeight, schedule]);

  return (
    <div
      data-slot="hexagon-background"
      // bg-[#171717] matches GRID_BG — prevents flash before canvas first renders
      className={cn('relative size-full overflow-hidden bg-[#171717]', className)}
      {...props}
    >
      <canvas
        ref={canvasRef}
        style={{ position: 'absolute', inset: 0, display: 'block', width: '100%', height: '100%' }}
      />
      {children}
    </div>
  );
}
