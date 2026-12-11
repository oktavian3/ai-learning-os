"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useMotion } from "@/components/motion/MotionContext";

const DEFAULT_GREETINGS = [
  "halo, mau belajar apa hari ini?",
  "bingung mulai dari mana? coba modul 01 dulu.",
  "tekan ⌘K kalau mau cari istilah cepat.",
  "tip: konteks yang rapi selalu menang dari prompt panjang.",
  "prompt kurang pas? cek contoh pemula vs pro di bawah.",
] as const;

const GLANCE_SEQUENCE: readonly [number, number][] = [
  [-1, 0],
  [0, 0],
  [1, 0],
  [0, -1],
  [0, 0],
];

const HAPPY_EYE_PIXELS: readonly [number, number][] = [
  // Left happy ^ arc
  [5, 8],
  [6, 7],
  [7, 7],
  [8, 8],
  // Right happy ^ arc (mirror symmetric across x <-> 19-x)
  [11, 8],
  [12, 7],
  [13, 7],
  [14, 8],
];

interface PixelMascotProps {
  initialMessage?: string;
  compact?: boolean;
  className?: string;
}

export function PixelMascot({
  initialMessage,
  compact = false,
  className = "",
}: PixelMascotProps) {
  const { motionEnabled } = useMotion();
  const svgRef = useRef<SVGSVGElement>(null);

  const [greetingIndex, setGreetingIndex] = useState(0);
  const [hasCycled, setHasCycled] = useState(false);
  const [breathFrame, setBreathFrame] = useState<0 | 1>(0);
  const [isBlinking, setIsBlinking] = useState(false);
  const [isGreeting, setIsGreeting] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [eyeOffset, setEyeOffset] = useState<{ dx: number; dy: number }>({ dx: 0, dy: 0 });

  const greetTimeoutRef = useRef<number | null>(null);

  const triggerTimedGreet = useCallback((durationMs: number) => {
    if (greetTimeoutRef.current !== null) {
      window.clearTimeout(greetTimeoutRef.current);
    }
    setIsGreeting(true);
    greetTimeoutRef.current = window.setTimeout(() => {
      setIsGreeting(false);
      greetTimeoutRef.current = null;
    }, durationMs);
  }, []);

  // Reset animated states cleanly whenever Motion is turned OFF
  useEffect(() => {
    if (!motionEnabled) {
      setBreathFrame(0);
      setIsBlinking(false);
      setIsGreeting(false);
      setEyeOffset({ dx: 0, dy: 0 });
      if (greetTimeoutRef.current !== null) {
        window.clearTimeout(greetTimeoutRef.current);
        greetTimeoutRef.current = null;
      }
      return;
    }

    // Initial mount greet when motion is enabled
    triggerTimedGreet(4000);
    return () => {
      if (greetTimeoutRef.current !== null) {
        window.clearTimeout(greetTimeoutRef.current);
        greetTimeoutRef.current = null;
      }
    };
  }, [motionEnabled, triggerTimedGreet]);

  // 2-frame discrete pixel breathing (1200ms cadence)
  useEffect(() => {
    if (!motionEnabled) return;
    const id = window.setInterval(() => {
      setBreathFrame((frame) => (frame === 0 ? 1 : 0));
    }, 1200);
    return () => window.clearInterval(id);
  }, [motionEnabled]);

  // Randomized idle blink (3.2s - 5.8s interval, 140ms closed)
  useEffect(() => {
    if (!motionEnabled) return;
    let blinkStartTimer: number | null = null;
    let blinkEndTimer: number | null = null;
    let cancelled = false;

    const scheduleBlink = () => {
      const delay = 3200 + Math.floor(Math.random() * 2600);
      blinkStartTimer = window.setTimeout(() => {
        if (cancelled) return;
        setIsBlinking(true);
        blinkEndTimer = window.setTimeout(() => {
          if (cancelled) return;
          setIsBlinking(false);
          scheduleBlink();
        }, 140);
      }, delay);
    };

    scheduleBlink();
    return () => {
      cancelled = true;
      if (blinkStartTimer !== null) window.clearTimeout(blinkStartTimer);
      if (blinkEndTimer !== null) window.clearTimeout(blinkEndTimer);
    };
  }, [motionEnabled]);

  // Desktop cursor eye-tracking (rAF-throttled, quantized) & mobile periodic glance
  useEffect(() => {
    if (!motionEnabled) return;

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (finePointer) {
      let rafId = 0;
      let pointerX = 0;
      let pointerY = 0;

      const updateEyes = () => {
        rafId = 0;
        const el = svgRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const vx = pointerX - cx;
        const vy = pointerY - cy;

        const nextDx = Math.abs(vx) < 40 ? 0 : vx > 0 ? 1 : -1;
        const nextDy = Math.abs(vy) < 40 ? 0 : vy > 0 ? 1 : -1;

        setEyeOffset((prev) =>
          prev.dx === nextDx && prev.dy === nextDy ? prev : { dx: nextDx, dy: nextDy },
        );
      };

      const onPointerMove = (event: PointerEvent) => {
        pointerX = event.clientX;
        pointerY = event.clientY;
        if (!rafId) {
          rafId = window.requestAnimationFrame(updateEyes);
        }
      };

      window.addEventListener("pointermove", onPointerMove, { passive: true });
      return () => {
        window.removeEventListener("pointermove", onPointerMove);
        if (rafId) window.cancelAnimationFrame(rafId);
      };
    }

    // Touch / coarse pointer: calm periodic glance
    let step = 0;
    const id = window.setInterval(() => {
      const [dx, dy] = GLANCE_SEQUENCE[step % GLANCE_SEQUENCE.length];
      step += 1;
      setEyeOffset({ dx, dy });
    }, 3800);
    return () => window.clearInterval(id);
  }, [motionEnabled]);

  const handleInteract = () => {
    setHasCycled(true);
    setGreetingIndex((index) => (index + 1) % DEFAULT_GREETINGS.length);
    if (motionEnabled) {
      triggerTimedGreet(1800);
    }
  };

  const activeMessage =
    initialMessage && !hasCycled ? initialMessage : DEFAULT_GREETINGS[greetingIndex];

  const showHappyEyes = motionEnabled && (isGreeting || isHovered);
  const showBlink = motionEnabled && !showHappyEyes && isBlinking;
  const headTransform = motionEnabled && breathFrame === 1 ? "translate(0 -1)" : undefined;

  return (
    <div
      className={`flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4 ${className}`.trim()}
    >
      <button
        type="button"
        onClick={handleInteract}
        onPointerEnter={() => setIsHovered(true)}
        onPointerLeave={() => setIsHovered(false)}
        aria-label="Sapa maskot NuraiLabs dan ganti pesan"
        className="group relative shrink-0 cursor-pointer border-0 bg-transparent p-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tech"
      >
        <svg
          ref={svgRef}
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          shapeRendering="crispEdges"
          className={`pixel-art block ${
            compact ? "h-[100px] w-[100px]" : "h-[100px] w-[100px] md:h-[120px] md:w-[120px]"
          }`}
          role="img"
          aria-label="Maskot robot pixel NuraiLabs"
        >
          {/* Anchored feet (Row 18) */}
          <g id="bot-legs">
            <rect x={5} y={18} width={3} height={1} fill="#141414" />
            <rect x={12} y={18} width={3} height={1} fill="#141414" />
          </g>

          {/* Torso & neck (Rows 13-17) */}
          <g id="bot-torso">
            {/* Neck */}
            <rect x={6} y={13} width={8} height={1} fill="#141414" />
            {/* Shoulders & body outline */}
            <rect x={4} y={14} width={12} height={4} fill="#141414" />
            <rect x={3} y={15} width={14} height={2} fill="#141414" />
            {/* Paper torso panel */}
            <rect x={6} y={14} width={8} height={3} fill="#F6F5F0" />
            <rect x={4} y={15} width={12} height={2} fill="#F6F5F0" />
            {/* Technical Blue core LED (subtle 2-frame pixel toggle when breathing) */}
            {motionEnabled && breathFrame === 1 ? (
              <>
                <rect x={9} y={15} width={1} height={1} fill="#1D4ED8" />
                <rect x={10} y={16} width={1} height={1} fill="#1D4ED8" />
              </>
            ) : (
              <rect x={9} y={15} width={2} height={2} fill="#1D4ED8" />
            )}
          </g>

          {/* Head, antenna, ears & dark visor (Rows 1-12, shifts -1px on breath) */}
          <g id="bot-head" transform={headTransform}>
            {/* Greet antenna sparks (Row 0, visible during happy greet) */}
            {showHappyEyes && (
              <>
                <rect x={7} y={0} width={1} height={1} fill="#1D4ED8" />
                <rect x={12} y={0} width={1} height={1} fill="#1D4ED8" />
              </>
            )}

            {/* Antenna LED bulb & stem */}
            <rect x={9} y={1} width={2} height={1} fill="#1D4ED8" />
            <rect x={9} y={2} width={2} height={1} fill="#141414" />

            {/* Ear pods (Left x=1, Right x=18) */}
            <rect x={1} y={6} width={1} height={2} fill="#1D4ED8" />
            <rect x={1} y={8} width={1} height={1} fill="#141414" />
            <rect x={18} y={6} width={1} height={2} fill="#1D4ED8" />
            <rect x={18} y={8} width={1} height={1} fill="#141414" />

            {/* Head outer silhouette */}
            <rect x={3} y={3} width={14} height={10} fill="#141414" />
            <rect x={2} y={4} width={16} height={8} fill="#141414" />

            {/* Paper faceplate */}
            <rect x={3} y={4} width={14} height={8} fill="#F6F5F0" />

            {/* Dark visor screen (x=4..15, y=5..10) */}
            <rect x={4} y={5} width={12} height={6} fill="#141414" />

            {/* Pixel Eyes Layer */}
            <g id="bot-eyes">
              {showHappyEyes ? (
                HAPPY_EYE_PIXELS.map(([x, y]) => (
                  <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill="#F6F5F0" />
                ))
              ) : showBlink ? (
                <>
                  <rect x={6 + eyeOffset.dx} y={8} width={2} height={1} fill="#F6F5F0" />
                  <rect x={12 + eyeOffset.dx} y={8} width={2} height={1} fill="#F6F5F0" />
                </>
              ) : (
                <>
                  <rect
                    x={6 + eyeOffset.dx}
                    y={7 + eyeOffset.dy}
                    width={2}
                    height={2}
                    fill="#F6F5F0"
                  />
                  <rect
                    x={12 + eyeOffset.dx}
                    y={7 + eyeOffset.dy}
                    width={2}
                    height={2}
                    fill="#F6F5F0"
                  />
                </>
              )}
            </g>
          </g>
        </svg>
      </button>

      {/* Monospace speech bubble with stepped crisp pixel tail */}
      <div className="relative max-w-[260px] flex-1">
        {/* Desktop left-pointing stepped pixel tail */}
        <svg
          width={6}
          height={10}
          viewBox="0 0 6 10"
          fill="none"
          shapeRendering="crispEdges"
          aria-hidden="true"
          className="pixel-art absolute -left-[5px] top-1/2 hidden -translate-y-1/2 sm:block"
        >
          <rect x={4} y={1} width={2} height={8} fill="#F6F5F0" />
          <rect x={2} y={3} width={2} height={4} fill="#F6F5F0" />
          <rect x={0} y={4} width={2} height={2} fill="#141414" />
          <rect x={2} y={2} width={2} height={1} fill="#141414" />
          <rect x={4} y={0} width={1} height={2} fill="#141414" />
          <rect x={2} y={7} width={2} height={1} fill="#141414" />
          <rect x={4} y={8} width={1} height={2} fill="#141414" />
        </svg>
        <div
          aria-live="polite"
          className="border border-ink bg-paper px-3 py-2 font-mono text-[12px] leading-[1.45] text-ink shadow-pixel"
        >
          {activeMessage}
        </div>
        <p className="mt-1.5 font-mono text-[11px] text-ink-muted">
          klik bot untuk sapa
        </p>
      </div>
    </div>
  );
}
