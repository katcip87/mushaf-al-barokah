import React, { useCallback, useEffect, useRef, useState } from 'react';

export interface PageCurlDeckProps {
  current: React.ReactNode;
  next?: React.ReactNode;
  prev?: React.ReactNode;
  canNext: boolean;
  canPrev: boolean;
  onNext: () => void;
  onPrev: () => void;
  onTap: (target?: HTMLElement | null) => void;
  onLongPress?: (target: HTMLElement | null) => void;
  longPressMs?: number;
  theme?: 'parchment' | 'light' | 'dark';
  pageKey: string | number;
  className?: string;
}

interface Vec2 {
  x: number;
  y: number;
}

type CurlDir = 'next' | 'prev';

interface ActiveCurl {
  dir: CurlDir;
  corner: Vec2;
  finger: Vec2;
  w: number;
  h: number;
}

/**
 * Clips a convex polygon against half-plane: ((P - M) · n) * side >= 0
 */
function clipPolygonByHalfPlane(
  poly: Vec2[],
  m: Vec2,
  n: Vec2,
  side: 1 | -1
): Vec2[] {
  const out: Vec2[] = [];
  const len = poly.length;
  if (len === 0) return out;

  const evalDist = (p: Vec2) => ((p.x - m.x) * n.x + (p.y - m.y) * n.y) * side;

  for (let i = 0; i < len; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % len];
    const da = evalDist(a);
    const db = evalDist(b);
    const aIn = da >= -1e-4;
    const bIn = db >= -1e-4;

    if (aIn && bIn) {
      out.push(b);
    } else if (aIn && !bIn) {
      const t = da / (da - db);
      out.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
    } else if (!aIn && bIn) {
      const t = da / (da - db);
      out.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
      out.push(b);
    }
  }
  return out;
}

function reflectPoint(p: Vec2, m: Vec2, n: Vec2): Vec2 {
  const d = (p.x - m.x) * n.x + (p.y - m.y) * n.y;
  return { x: p.x - 2 * d * n.x, y: p.y - 2 * d * n.y };
}

function toClipPolygon(poly: Vec2[], w: number, h: number): string {
  if (poly.length < 3) return 'polygon(0 0, 0 0, 0 0)';
  let pts = '';
  for (let i = 0; i < poly.length; i++) {
    if (i > 0) pts += ',';
    pts += `${((poly[i].x / w) * 100).toFixed(2)}% ${((poly[i].y / h) * 100).toFixed(2)}%`;
  }
  return `polygon(${pts})`;
}

function toSvgPoints(pts: Vec2[]): string {
  let out = '';
  for (let i = 0; i < pts.length; i++) {
    if (i > 0) out += ' ';
    out += `${pts[i].x.toFixed(1)},${pts[i].y.toFixed(1)}`;
  }
  return out;
}

function constrainFinger(corner: Vec2, raw: Vec2, w: number, h: number, dir: CurlDir): Vec2 {
  let fx = raw.x;
  let fy = raw.y;

  const spineX = dir === 'next' ? w : 0;
  const dx = fx - spineX;
  const dy = fy - corner.y;
  const dist = Math.hypot(dx, dy);
  const maxDist = w * 1.02;

  if (dist > maxDist && dist > 0.001) {
    fx = spineX + (dx / dist) * maxDist;
    fy = corner.y + (dy / dist) * maxDist;
  }

  const otherSpineY = corner.y === 0 ? h : 0;
  const dx2 = fx - spineX;
  const dy2 = fy - otherSpineY;
  const dist2 = Math.hypot(dx2, dy2);
  const maxDist2 = Math.hypot(w, h) * 1.01;
  if (dist2 > maxDist2 && dist2 > 0.001) {
    fx = spineX + (dx2 / dist2) * maxDist2;
    fy = otherSpineY + (dy2 / dist2) * maxDist2;
  }

  const dcx = fx - corner.x;
  const dcy = fy - corner.y;
  if (dir === 'next' && dcx < 2) fx = corner.x + 2;
  if (dir === 'prev' && dcx > -2) fx = corner.x - 2;
  if (Math.hypot(dcx, dcy) < 2) {
    fx = corner.x + (dir === 'next' ? 2 : -2);
  }

  return { x: fx, y: fy };
}

/**
 * Memoized slot prevents React from re-rendering heavy Arabic/translation trees during drag.
 */
const SheetLayer = React.memo<{ children: React.ReactNode }>(({ children }) => <>{children}</>);
SheetLayer.displayName = 'SheetLayer';

export const PageCurlDeck: React.FC<PageCurlDeckProps> = ({
  current,
  next,
  prev,
  canNext,
  canPrev,
  onNext,
  onPrev,
  onTap,
  onLongPress,
  longPressMs = 450,
  theme = 'parchment',
  pageKey,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  // Only re-render React ONCE when curl starts and ONCE when curl ends
  const [activeDir, setActiveDir] = useState<CurlDir | null>(null);

  // Direct DOM refs for 60fps zero-rerender drag updates
  const curlRef = useRef<ActiveCurl | null>(null);
  const topLayerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const gradRef = useRef<SVGLinearGradientElement>(null);
  const shadowPolyOuterRef = useRef<SVGPolygonElement>(null);
  const shadowPolyInnerRef = useRef<SVGPolygonElement>(null);
  const backPolyRef = useRef<SVGPolygonElement>(null);
  const creaseLineRef = useRef<SVGLineElement>(null);

  const rafAnimRef = useRef<number | null>(null);
  const rafMoveRef = useRef<number | null>(null);
  const longPressTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pointerRef = useRef<{
    id: number;
    startX: number;
    startY: number;
    lastX: number;
    lastTime: number;
    velocityX: number;
    moved: boolean;
    longPressed: boolean;
    downTarget: HTMLElement | null;
    dir: CurlDir | null;
    corner: Vec2;
    w: number;
    h: number;
  } | null>(null);

  const clearLongPressTimer = () => {
    if (longPressTimerRef.current !== null) {
      clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
  };

  const stopRafs = () => {
    clearLongPressTimer();
    if (rafAnimRef.current !== null) {
      window.cancelAnimationFrame(rafAnimRef.current);
      rafAnimRef.current = null;
    }
    if (rafMoveRef.current !== null) {
      window.cancelAnimationFrame(rafMoveRef.current);
      rafMoveRef.current = null;
    }
  };

  useEffect(() => () => stopRafs(), []);

  const applyCurlToDom = useCallback((curl: ActiveCurl | null) => {
    const topEl = topLayerRef.current;
    const svgEl = svgRef.current;
    const backEl = backPolyRef.current;
    const shOuter = shadowPolyOuterRef.current;
    const shInner = shadowPolyInnerRef.current;
    const creaseEl = creaseLineRef.current;
    const gradEl = gradRef.current;

    if (!curl || !topEl || !svgEl || !backEl || !creaseEl || !gradEl) {
      if (topEl) topEl.style.clipPath = '';
      return;
    }

    const { corner, finger, w, h, dir } = curl;
    const m: Vec2 = { x: (corner.x + finger.x) / 2, y: (corner.y + finger.y) / 2 };
    const vx = finger.x - corner.x;
    const vy = finger.y - corner.y;
    const vLen = Math.hypot(vx, vy) || 1;
    const n: Vec2 = { x: vx / vLen, y: vy / vLen };

    const rectPoly: Vec2[] = [
      { x: 0, y: 0 },
      { x: w, y: 0 },
      { x: w, y: h },
      { x: 0, y: h },
    ];

    const flatPoly = clipPolygonByHalfPlane(rectPoly, m, n, 1);
    const peeledPoly = clipPolygonByHalfPlane(rectPoly, m, n, -1);
    const backPoly = peeledPoly.map((pt) => reflectPoint(pt, m, n));

    const lineDirX = -n.y;
    const lineDirY = n.x;
    const lx1 = m.x - lineDirX * 2000;
    const ly1 = m.y - lineDirY * 2000;
    const lx2 = m.x + lineDirX * 2000;
    const ly2 = m.y + lineDirY * 2000;

    topEl.style.clipPath = toClipPolygon(flatPoly, w, h);

    svgEl.setAttribute('viewBox', `0 0 ${w} ${h}`);
    gradEl.setAttribute('x1', corner.x.toFixed(1));
    gradEl.setAttribute('y1', corner.y.toFixed(1));
    gradEl.setAttribute('x2', finger.x.toFixed(1));
    gradEl.setAttribute('y2', finger.y.toFixed(1));

    if (backPoly.length >= 3) {
      const pts = toSvgPoints(backPoly);
      backEl.setAttribute('points', pts);
      backEl.style.display = '';

      // Lightweight dual-layer drop shadow polygons (zero GPU blur filter cost!)
      const sxOuter = dir === 'next' ? -14 : 14;
      const sxInner = dir === 'next' ? -5 : 5;
      if (shOuter) {
        shOuter.setAttribute(
          'points',
          toSvgPoints(backPoly.map((pt) => ({ x: pt.x + sxOuter, y: pt.y + 8 })))
        );
        shOuter.style.display = '';
      }
      if (shInner) {
        shInner.setAttribute(
          'points',
          toSvgPoints(backPoly.map((pt) => ({ x: pt.x + sxInner, y: pt.y + 3 })))
        );
        shInner.style.display = '';
      }
    } else {
      backEl.style.display = 'none';
      if (shOuter) shOuter.style.display = 'none';
      if (shInner) shInner.style.display = 'none';
    }

    creaseEl.setAttribute('x1', lx1.toFixed(1));
    creaseEl.setAttribute('y1', ly1.toFixed(1));
    creaseEl.setAttribute('x2', lx2.toFixed(1));
    creaseEl.setAttribute('y2', ly2.toFixed(1));
  }, []);

  // Immediately paint the initial curl geometry as soon as activeDir mounts
  useEffect(() => {
    if (activeDir && curlRef.current) {
      applyCurlToDom(curlRef.current);
    }
  }, [activeDir, applyCurlToDom]);

  const animateToTarget = useCallback(
    (startCurl: ActiveCurl, targetFinger: Vec2, commit: boolean, durationMs = 260) => {
      if (rafAnimRef.current !== null) {
        window.cancelAnimationFrame(rafAnimRef.current);
        rafAnimRef.current = null;
      }
      const startTime = performance.now();
      const sx = startCurl.finger.x;
      const sy = startCurl.finger.y;

      const step = (now: number) => {
        const rawT = Math.min(1, (now - startTime) / durationMs);
        const t = 1 - Math.pow(1 - rawT, 3);
        const fx = sx + (targetFinger.x - sx) * t;
        const fy = sy + (targetFinger.y - sy) * t;

        if (rawT < 1) {
          const nextCurl: ActiveCurl = { ...startCurl, finger: { x: fx, y: fy } };
          curlRef.current = nextCurl;
          applyCurlToDom(nextCurl);
          rafAnimRef.current = window.requestAnimationFrame(step);
        } else {
          rafAnimRef.current = null;
          curlRef.current = null;
          if (commit) {
            if (startCurl.dir === 'next') onNext();
            else onPrev();
          }
          setActiveDir(null);
        }
      };

      rafAnimRef.current = window.requestAnimationFrame(step);
    },
    [applyCurlToDom, onNext, onPrev]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const target = e.target as HTMLElement | null;
    if (target && target.closest('button, input, select, a')) return;
    if (rafAnimRef.current !== null) return;

    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const lx = e.clientX - rect.left;
    const ly = e.clientY - rect.top;

    const cornerY = ly < rect.height * 0.42 ? 0 : ly > rect.height * 0.58 ? rect.height : ly;

    clearLongPressTimer();
    e.currentTarget.setPointerCapture(e.pointerId);
    pointerRef.current = {
      id: e.pointerId,
      startX: lx,
      startY: ly,
      lastX: lx,
      lastTime: performance.now(),
      velocityX: 0,
      moved: false,
      longPressed: false,
      downTarget: target,
      dir: null,
      corner: { x: 0, y: cornerY },
      w: rect.width,
      h: rect.height,
    };

    if (onLongPress) {
      const capturedId = e.pointerId;
      longPressTimerRef.current = setTimeout(() => {
        longPressTimerRef.current = null;
        const p = pointerRef.current;
        if (!p || p.id !== capturedId || p.moved) return;
        p.longPressed = true;
        if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
          try {
            navigator.vibrate(18);
          } catch {
            // Ignore vibration restrictions
          }
        }
        onLongPress(p.downTarget);
      }, longPressMs);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = pointerRef.current;
    if (!p || p.id !== e.pointerId) return;
    if (p.longPressed) return;
    const el = containerRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const lx = e.clientX - rect.left;
    const ly = e.clientY - rect.top;
    const dx = lx - p.startX;
    const dy = ly - p.startY;
    const now = performance.now();
    const dt = Math.max(1, now - p.lastTime);
    p.velocityX = (lx - p.lastX) / dt;
    p.lastX = lx;
    p.lastTime = now;

    if (!p.moved) {
      if (Math.hypot(dx, dy) < 7) return;
      clearLongPressTimer();
      if (Math.abs(dy) > Math.abs(dx) * 2.4) {
        pointerRef.current = null;
        return;
      }
      p.moved = true;
      if (dx > 0) {
        p.dir = 'next';
        p.corner = { x: 0, y: p.corner.y };
      } else {
        p.dir = 'prev';
        p.corner = { x: p.w, y: p.corner.y };
      }
    }

    const dir = p.dir;
    if (!dir) return;
    if ((dir === 'next' && !canNext) || (dir === 'prev' && !canPrev)) {
      return;
    }

    const rawFinger: Vec2 = {
      x: p.corner.x + dx,
      y: Math.max(0, Math.min(p.h, p.corner.y + dy)),
    };
    const finger = constrainFinger(p.corner, rawFinger, p.w, p.h, dir);

    const nextCurl: ActiveCurl = {
      dir,
      corner: p.corner,
      finger,
      w: p.w,
      h: p.h,
    };
    curlRef.current = nextCurl;

    if (activeDir !== dir) {
      setActiveDir(dir);
    } else if (rafMoveRef.current === null) {
      rafMoveRef.current = window.requestAnimationFrame(() => {
        rafMoveRef.current = null;
        if (curlRef.current) applyCurlToDom(curlRef.current);
      });
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    clearLongPressTimer();
    const p = pointerRef.current;
    if (!p || p.id !== e.pointerId) return;
    pointerRef.current = null;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (rafMoveRef.current !== null) {
      window.cancelAnimationFrame(rafMoveRef.current);
      rafMoveRef.current = null;
    }

    if (p.longPressed) {
      return;
    }

    if (!p.moved) {
      onTap(p.downTarget);
      return;
    }

    const curl = curlRef.current;
    if (!curl || !p.dir) {
      curlRef.current = null;
      setActiveDir(null);
      return;
    }

    if (p.dir === 'next' && canNext) {
      const progress = curl.finger.x / curl.w;
      const shouldCommit = progress > 0.25 || p.velocityX > 0.42;
      const target: Vec2 = shouldCommit
        ? { x: curl.w * 2.05, y: curl.corner.y }
        : { x: 0, y: curl.corner.y };
      animateToTarget(curl, target, shouldCommit, shouldCommit ? 270 : 190);
    } else if (p.dir === 'prev' && canPrev) {
      const progress = (curl.w - curl.finger.x) / curl.w;
      const shouldCommit = progress > 0.25 || p.velocityX < -0.42;
      const target: Vec2 = shouldCommit
        ? { x: -curl.w * 1.05, y: curl.corner.y }
        : { x: curl.w, y: curl.corner.y };
      animateToTarget(curl, target, shouldCommit, shouldCommit ? 270 : 190);
    } else {
      curlRef.current = null;
      setActiveDir(null);
    }
  };

  const handlePointerCancel = () => {
    clearLongPressTimer();
    pointerRef.current = null;
    if (rafMoveRef.current !== null) {
      window.cancelAnimationFrame(rafMoveRef.current);
      rafMoveRef.current = null;
    }
    const curl = curlRef.current;
    if (curl) {
      animateToTarget(curl, { x: curl.corner.x, y: curl.corner.y }, false, 170);
    } else {
      setActiveDir(null);
    }
  };

  const isDark = theme === 'dark';
  const isLight = theme === 'light';

  return (
    <div
      ref={containerRef}
      data-page-key={pageKey}
      className={`relative w-full h-full overflow-hidden touch-none select-none cursor-grab active:cursor-grabbing ${className}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      onContextMenu={onLongPress ? (e) => e.preventDefault() : undefined}
    >
      {/* BASE LAYER: idle shows current; dragging reveals next/prev underneath */}
      <div className="absolute inset-0 z-10" style={{ contain: 'strict' }}>
        {activeDir === 'next' && next ? (
          <SheetLayer>{next}</SheetLayer>
        ) : activeDir === 'prev' && prev ? (
          <SheetLayer>{prev}</SheetLayer>
        ) : (
          <SheetLayer>{current}</SheetLayer>
        )}
      </div>

      {/* ACTIVE CURL OVERLAY (direct DOM mutation via refs — 60fps zero React re-renders!) */}
      {activeDir && (
        <>
          <div
            ref={topLayerRef}
            className="absolute inset-0 z-20 will-change-[clip-path]"
            style={{ contain: 'strict' }}
          >
            <SheetLayer>{current}</SheetLayer>
          </div>

          <svg
            ref={svgRef}
            className="pointer-events-none absolute inset-0 z-30 w-full h-full overflow-visible"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient ref={gradRef} id="curlPaperGrad" gradientUnits="userSpaceOnUse">
                {isDark ? (
                  <>
                    <stop offset="0%" stopColor="#0f172a" stopOpacity="0.96" />
                    <stop offset="40%" stopColor="#1e293b" stopOpacity="0.98" />
                    <stop offset="72%" stopColor="#334155" stopOpacity="0.98" />
                    <stop offset="100%" stopColor="#1e293b" stopOpacity="0.96" />
                  </>
                ) : isLight ? (
                  <>
                    <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0.96" />
                    <stop offset="40%" stopColor="#f1f5f9" stopOpacity="0.98" />
                    <stop offset="72%" stopColor="#ffffff" stopOpacity="1" />
                    <stop offset="100%" stopColor="#e2e8f0" stopOpacity="0.98" />
                  </>
                ) : (
                  <>
                    <stop offset="0%" stopColor="#d8c8a0" stopOpacity="0.97" />
                    <stop offset="35%" stopColor="#f5edd8" stopOpacity="0.99" />
                    <stop offset="68%" stopColor="#fffdf7" stopOpacity="1" />
                    <stop offset="100%" stopColor="#e8dac0" stopOpacity="0.98" />
                  </>
                )}
              </linearGradient>
            </defs>

            {/* Lightweight dual-layer shadow (zero Gaussian blur cost = 60fps smooth!) */}
            <polygon ref={shadowPolyOuterRef} fill="rgba(0,0,0,0.09)" />
            <polygon ref={shadowPolyInnerRef} fill="rgba(0,0,0,0.14)" />

            {/* Mirrored back-face of the curled sheet */}
            <polygon
              ref={backPolyRef}
              fill="url(#curlPaperGrad)"
              stroke={isDark ? 'rgba(255,255,255,0.18)' : 'rgba(120,96,52,0.34)'}
              strokeWidth="1"
            />

            {/* Soft highlight line along the fold crease */}
            <line
              ref={creaseLineRef}
              stroke={isDark ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.7)'}
              strokeWidth="2"
            />
          </svg>
        </>
      )}
    </div>
  );
};
