"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { Play, Pause, ArrowCounterClockwise, Camera } from "@phosphor-icons/react";
import { BrandMark } from "./BrandMark";

const DURATION = 14.5;
const WIDTH = 1440;
const HEIGHT = 1152;
const STILL_TIMESTAMPS = [0, 1.6, 2.5, 5.0, 6.5, 9.3, 11.0];

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function easeInOutQuad(t: number) {
  const x = clamp(t, 0, 1);
  return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
}

/**
 * Integrates the flight speed curve (share of 770 px/s cruise):
 * 0 at 0s -> 0.5 by 0.6s -> held 0.5 to 1.25s -> 1.0 by 1.6s -> ~1.0 to 7.3s -> 0.12 by 8.3s.
 */
function speedAt(t: number): number {
  if (t <= 0) return 0;
  if (t < 0.6) return 0.5 * smoothstep(0, 0.6, t);
  if (t < 1.25) return 0.5;
  if (t < 1.6) return 0.5 + 0.5 * smoothstep(1.25, 1.6, t);
  if (t < 7.3) return 1.0;
  if (t < 8.3) return 1.0 - 0.88 * smoothstep(7.3, 8.3, t);
  return 0.12 * (1 - smoothstep(8.3, 9.25, t));
}

function integratePosition(t: number): number {
  const steps = 120;
  const dt = clamp(t, 0, 9.25) / steps;
  let sum = 0;
  for (let i = 0; i < steps; i++) {
    sum += speedAt((i + 0.5) * dt) * dt;
  }
  return sum * 770;
}

function createStudioTextures() {
  // Base landing page texture (1440 x 3600)
  const pageCanvas = document.createElement("canvas");
  pageCanvas.width = 1440;
  pageCanvas.height = 3600;
  const ctx = pageCanvas.getContext("2d")!;

  ctx.fillStyle = "#f5f7f9";
  ctx.fillRect(0, 0, 1440, 3600);

  // Hero card background
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.roundRect(72, 90, 1296, 760, 38);
  ctx.fill();
  ctx.strokeStyle = "rgba(26,33,51,0.08)";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Hero typography
  ctx.fillStyle = "#111318";
  ctx.font = "500 58px Geist, system-ui, sans-serif";
  ctx.fillText("Eighteen years of craft,", 130, 260);
  ctx.fillStyle = "#8b8b92";
  ctx.font = "italic 62px 'Instrument Serif', Georgia, serif";
  ctx.fillText("automated to never miss.", 130, 330);

  ctx.fillStyle = "#5c606b";
  ctx.font = "400 22px Geist, system-ui, sans-serif";
  ctx.fillText("Brand Identity (2008) -> UI/UX -> WordPress -> Next.js & AI Systems", 130, 395);

  // Hero button
  ctx.fillStyle = "#111318";
  ctx.beginPath();
  ctx.roundRect(130, 455, 220, 56, 28);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = "500 18px Geist, system-ui, sans-serif";
  ctx.fillText("Start a project brief", 162, 489);

  // Section 2: 2008 - Present Timeline
  ctx.fillStyle = "#111318";
  ctx.font = "500 42px Geist, system-ui, sans-serif";
  ctx.fillText("Built on eighteen years, not overnight prompts.", 100, 1010);

  const eras = [
    ["2008 - 2012", "Brand Identity"],
    ["2013 - 2017", "UI/UX Systems"],
    ["2018 - 2022", "WordPress & Web"],
    ["2023 - Present", "AI & Vibe Coding"],
  ];
  eras.forEach(([yr, title], i) => {
    const x = 100 + i * 315;
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.roundRect(x, 1070, 290, 280, 24);
    ctx.fill();
    ctx.strokeStyle = "rgba(26,33,51,0.08)";
    ctx.stroke();

    ctx.fillStyle = "#8b8b92";
    ctx.font = "500 15px monospace";
    ctx.fillText(yr, x + 28, 1120);
    ctx.fillStyle = "#111318";
    ctx.font = "500 24px Geist, system-ui, sans-serif";
    ctx.fillText(title, x + 28, 1165);
  });

  // Section 3: Capabilities
  ctx.fillStyle = "#111318";
  ctx.font = "500 42px Geist, system-ui, sans-serif";
  ctx.fillText("Two disciplines, one unified system.", 100, 1520);

  ["Web Design & Engineering", "AI Automations & Workflows"].forEach((heading, i) => {
    const x = 100 + i * 635;
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.roundRect(x, 1580, 605, 420, 24);
    ctx.fill();
    ctx.strokeStyle = "rgba(26,33,51,0.08)";
    ctx.stroke();

    ctx.fillStyle = "#111318";
    ctx.font = "500 28px Geist, system-ui, sans-serif";
    ctx.fillText(heading, x + 36, 1650);
    ctx.fillStyle = "#5c606b";
    ctx.font = "400 19px Geist, system-ui, sans-serif";
    ctx.fillText("Next.js Static Export • AI Voice Receptionist • Missed-Call Text-Back", x + 36, 1700);
  });

  // Section 4: System Blueprints
  ctx.fillStyle = "#111318";
  ctx.font = "500 42px Geist, system-ui, sans-serif";
  ctx.fillText("Representative architectures.", 100, 2180);

  for (let i = 0; i < 3; i++) {
    const x = 100 + i * 420;
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.roundRect(x, 2240, 395, 340, 24);
    ctx.fill();
    ctx.strokeStyle = "rgba(26,33,51,0.08)";
    ctx.stroke();
  }

  // Footer
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.roundRect(72, 3160, 1296, 300, 24);
  ctx.fill();
  ctx.fillStyle = "#111318";
  ctx.font = "500 36px Geist, system-ui, sans-serif";
  ctx.fillText("DevOnCrocs — Ready to ship the next version?", 130, 3300);

  // Lifted mockup card texture
  const mockupCanvas = document.createElement("canvas");
  mockupCanvas.width = 560;
  mockupCanvas.height = 440;
  const mctx = mockupCanvas.getContext("2d")!;
  mctx.fillStyle = "#ffffff";
  mctx.beginPath();
  mctx.roundRect(0, 0, 560, 440, 28);
  mctx.fill();
  mctx.strokeStyle = "rgba(26,33,51,0.1)";
  mctx.lineWidth = 2;
  mctx.stroke();
  mctx.fillStyle = "#0f766e";
  mctx.beginPath();
  mctx.arc(36, 36, 6, 0, Math.PI * 2);
  mctx.fill();
  mctx.fillStyle = "#111318";
  mctx.font = "500 18px monospace";
  mctx.fillText("Live Automation Workbench", 54, 42);
  mctx.fillStyle = "#f9fbfb";
  mctx.beginPath();
  mctx.roundRect(28, 76, 504, 96, 18);
  mctx.fill();
  mctx.fillStyle = "#111318";
  mctx.font = "500 17px Geist, system-ui, sans-serif";
  mctx.fillText("AI Voice Receptionist • 420ms response", 48, 118);
  mctx.fillStyle = "#5c606b";
  mctx.font = "400 15px Geist, system-ui, sans-serif";
  mctx.fillText("Slot verified: Thu 9:30 AM. SMS confirmation sent.", 48, 148);
  mctx.fillStyle = "#f9fbfb";
  mctx.beginPath();
  mctx.roundRect(28, 190, 504, 96, 18);
  mctx.fill();
  mctx.fillStyle = "#111318";
  mctx.font = "500 17px Geist, system-ui, sans-serif";
  mctx.fillText("Missed-Call Text-Back • 11s recovery", 48, 232);
  mctx.fillStyle = "#5c606b";
  mctx.font = "400 15px Geist, system-ui, sans-serif";
  mctx.fillText("Lead tagged & calendar link delivered via SMS.", 48, 262);

  // Logo tile texture
  const tileCanvas = document.createElement("canvas");
  tileCanvas.width = 256;
  tileCanvas.height = 256;
  const tctx = tileCanvas.getContext("2d")!;
  tctx.fillStyle = "#ffffff";
  tctx.beginPath();
  tctx.roundRect(8, 8, 240, 240, 52);
  tctx.fill();
  tctx.strokeStyle = "rgba(26,33,51,0.08)";
  tctx.lineWidth = 4;
  tctx.stroke();
  tctx.fillStyle = "#111318";
  tctx.beginPath();
  tctx.roundRect(48, 48, 160, 160, 36);
  tctx.fill();
  tctx.strokeStyle = "#ffffff";
  tctx.lineWidth = 10;
  tctx.beginPath();
  tctx.moveTo(96, 94);
  tctx.lineTo(132, 94);
  tctx.arc(132, 128, 34, -Math.PI / 2, Math.PI / 2);
  tctx.lineTo(96, 162);
  tctx.closePath();
  tctx.stroke();
  tctx.fillStyle = "#0f766e";
  tctx.beginPath();
  tctx.arc(168, 94, 11, 0, Math.PI * 2);
  tctx.fill();

  // Testimonial card texture
  const testCanvas = document.createElement("canvas");
  testCanvas.width = 920;
  testCanvas.height = 260;
  const qctx = testCanvas.getContext("2d")!;
  qctx.fillStyle = "#ffffff";
  qctx.beginPath();
  qctx.roundRect(0, 0, 920, 260, 28);
  qctx.fill();
  qctx.fillStyle = "#f9fbfb";
  qctx.beginPath();
  qctx.roundRect(34, 34, 852, 192, 18);
  qctx.fill();
  qctx.fillStyle = "#111318";
  qctx.font = "500 28px Geist, system-ui, sans-serif";
  qctx.fillText('"Good automation feels invisible to the customer,', 74, 115);
  qctx.fillStyle = "#8b8b92";
  qctx.font = "italic 32px 'Instrument Serif', Georgia, serif";
  qctx.fillText('and unmistakable on your calendar."', 74, 165);

  return { pageCanvas, mockupCanvas, tileCanvas, testCanvas };
}

interface FlyOverFilmProps {
  compact?: boolean;
  chromeless?: boolean;
  frameless?: boolean;
  scrollDriven?: boolean;
}

export function FlyOverFilm({
  compact = false,
  chromeless = false,
  frameless = false,
  scrollDriven = false,
}: FlyOverFilmProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(true);
  const playingRef = useRef(true);
  const timeRef = useRef(0);
  const lastRafRef = useRef<number | null>(null);

  const renderFrame = useCallback((t: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Bright studio floor (#f9fbfb center, #f2f3f6 corners)
    const grad = ctx.createRadialGradient(
      WIDTH * 0.5,
      HEIGHT * 0.48,
      60,
      WIDTH * 0.5,
      HEIGHT * 0.5,
      WIDTH * 0.72
    );
    grad.addColorStop(0, "#f9fbfb");
    grad.addColorStop(1, "#f2f3f6");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    const textures = (canvas as unknown as {
      __studioTex?: ReturnType<typeof createStudioTextures>;
    }).__studioTex ?? createStudioTextures();
    (canvas as unknown as {
      __studioTex?: ReturnType<typeof createStudioTextures>;
    }).__studioTex = textures;

    // Camera timeline calculations
    const flightY = integratePosition(t);
    const flightDist = 1360 + (1700 - 1360) * smoothstep(0, 8.2, t);
    const tiltDeg =
      t < 8.15
        ? 56
        : t < 8.95
          ? 56 * (1 - smoothstep(8.15, 8.95, t))
          : 0;

    // Rise & Overhead & Dive scale
    let pageScale = 1880 / flightDist;
    let pageOffsetY = -flightY;
    let pageRadius = 24;
    let clipHeight = 3600;
    let targetTopY = 0;

    if (t >= 7.75 && t < 9.25) {
      const riseP = easeInOutQuad((t - 7.75) / 1.5);
      pageScale = pageScale * (1 - riseP) + 0.295 * riseP;
      pageOffsetY = pageOffsetY * (1 - riseP) + 48 * riseP;
    } else if (t >= 9.25 && t < 9.47) {
      const creep = (t - 9.25) / 0.22;
      pageScale = 0.295 * (1 + 0.035 * creep);
      pageOffsetY = 48;
    } else if (t >= 9.47 && t < 9.97) {
      const diveP = easeInOutQuad((t - 9.47) / 0.5);
      pageScale = 0.305 * (1 - diveP) + (1018 / 1440) * diveP;
      targetTopY = 283 * diveP;
      pageRadius = 24 + 14 * diveP;
      clipHeight = 3600 * (1 - diveP) + 760 * diveP;
      pageOffsetY = targetTopY;
    } else if (t >= 9.97) {
      const holdP = (t - 9.97) / 4.53;
      pageScale = (1018 / 1440) * (1 + 0.02 * holdP);
      targetTopY = 283;
      pageRadius = 38;
      clipHeight = 760;
      pageOffsetY = targetTopY;
    }

    ctx.save();
    // Apply perspective compression for 56° tilt during flight
    const tiltRad = (tiltDeg * Math.PI) / 180;
    const foreshorten = Math.cos(tiltRad * 0.65);

    const drawW = 1440 * pageScale;
    const drawX = (WIDTH - drawW) * 0.5;
    const drawY =
      t < 9.47
        ? HEIGHT * 0.22 + pageOffsetY * pageScale * foreshorten
        : pageOffsetY;

    // Wide soft shadow under the page
    ctx.save();
    ctx.shadowColor = "rgba(26, 33, 51, 0.14)";
    ctx.shadowBlur = 64;
    ctx.shadowOffsetY = 28;
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.roundRect(drawX, drawY, drawW, clipHeight * pageScale * foreshorten, pageRadius);
    ctx.fill();
    ctx.restore();

    // Clipped page texture
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(drawX, drawY, drawW, clipHeight * pageScale * foreshorten, pageRadius);
    ctx.clip();
    ctx.drawImage(
      textures.pageCanvas,
      0,
      0,
      1440,
      clipHeight,
      drawX,
      drawY,
      drawW,
      clipHeight * pageScale * foreshorten
    );
    ctx.restore();

    // Lifted Hero Mockup Card with #1a2133 cast shadow
    if (t < 9.97) {
      const liftZ = 28 + 20 * smoothstep(0.1, 1.35, t) * (1 - smoothstep(7.75, 9.25, t));
      const mx = drawX + 760 * pageScale;
      const my = drawY + 170 * pageScale * foreshorten - liftZ * 0.3;
      const mw = 560 * pageScale;
      const mh = 440 * pageScale * foreshorten;

      ctx.save();
      ctx.globalAlpha = 0.26;
      ctx.filter = `blur(${Math.round(7 + 0.5 * liftZ)}px)`;
      ctx.fillStyle = "#1a2133";
      ctx.beginPath();
      ctx.roundRect(mx + 0.1 * liftZ, my + 4 + 0.36 * liftZ, mw, mh, 28 * pageScale);
      ctx.fill();
      ctx.restore();

      ctx.drawImage(textures.mockupCanvas, mx, my, mw, mh);
    }

    // Lifted Testimonial Card (5.45-6.3s rise)
    if (t > 3.5 && t < 9.47) {
      const tz = 22 + 90 * smoothstep(5.45, 6.3, t) * (1 - smoothstep(7.75, 9.0, t));
      const tx = drawX + 260 * pageScale;
      const ty = drawY + 2680 * pageScale * foreshorten - tz * 0.45;
      const tw = 920 * pageScale;
      const th = 260 * pageScale * foreshorten;

      ctx.save();
      ctx.globalAlpha = 0.26;
      ctx.filter = `blur(${Math.round(7 + 0.5 * tz)}px)`;
      ctx.fillStyle = "#1a2133";
      ctx.beginPath();
      ctx.roundRect(tx + 0.1 * tz, ty + 4 + 0.36 * tz, tw, th, 24 * pageScale);
      ctx.fill();
      ctx.restore();

      ctx.drawImage(textures.testCanvas, tx, ty, tw, th);
    }

    // Four Logo Tiles (0.1-1.35s lift, 9.47-14.5s corner framing)
    const tilePositions =
      t < 9.47
        ? [
            { x: drawX - 40, y: drawY - 20, size: 32 + 120 * smoothstep(0.1, 1.35, t), blur: 0 },
            { x: drawX + drawW - 110, y: drawY - 30, size: 32 + 130 * smoothstep(0.1, 1.35, t), blur: 0 },
          ]
        : [
            { x: drawX - 50, y: drawY - 45, size: 112, blur: 0 },
            { x: drawX + drawW - 55, y: drawY - 40, size: 108, blur: 0 },
            { x: 40, y: HEIGHT - 150, size: 220, blur: 14 },
            { x: WIDTH - 260, y: HEIGHT - 140, size: 230, blur: 16 },
          ];

    tilePositions.forEach((tile) => {
      ctx.save();
      if (tile.blur > 0) ctx.filter = `blur(${tile.blur}px)`;
      ctx.shadowColor = "rgba(26, 33, 51, 0.18)";
      ctx.shadowBlur = 28;
      ctx.shadowOffsetY = 14;
      ctx.drawImage(textures.tileCanvas, tile.x, tile.y, tile.size, tile.size);
      ctx.restore();
    });

    // End Title Card (9.97 - 14.5s)
    if (t >= 9.97) {
      const badgeAlpha = smoothstep(10.02, 10.35, t);
      if (badgeAlpha > 0) {
        ctx.save();
        ctx.globalAlpha = badgeAlpha;
        ctx.fillStyle = "#ffffff";
        ctx.shadowColor = "rgba(26, 33, 51, 0.08)";
        ctx.shadowBlur = 16;
        ctx.beginPath();
        ctx.roundRect(WIDTH * 0.5 - 105, 44, 210, 40, 20);
        ctx.fill();
        ctx.fillStyle = "#111318";
        ctx.font = "500 21px Geist, system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("DevOnCrocs", WIDTH * 0.5 + 8, 71);
        ctx.restore();
      }

      // Line 1: Geist 500 at 74px, one word every 0.06s from 10.12s
      const line1Words = ["Eighteen", "years", "of", "craft."];
      ctx.save();
      ctx.font = "500 74px Geist, system-ui, sans-serif";
      const total1W = ctx.measureText(line1Words.join(" ")).width;
      let cursor1 = WIDTH * 0.5 - total1W * 0.5;
      line1Words.forEach((word, i) => {
        const wStart = 10.12 + i * 0.06;
        const p = smoothstep(wStart, wStart + 0.34, t);
        if (p > 0) {
          ctx.save();
          ctx.globalAlpha = p;
          const blurPx = 12 * (1 - p);
          if (blurPx > 0.2) ctx.filter = `blur(${blurPx.toFixed(1)}px)`;
          ctx.fillStyle = "#111318";
          ctx.fillText(word, cursor1, 156 + 16 * (1 - p));
          ctx.restore();
        }
        cursor1 += ctx.measureText(`${word} `).width;
      });
      ctx.restore();

      // Line 2: Instrument Serif italic at 82px in #8b8b92, one word every 0.05s from 10.36s
      const line2Words = ["automated", "to", "never", "miss."];
      ctx.save();
      ctx.font = "italic 82px 'Instrument Serif', Georgia, serif";
      const total2W = ctx.measureText(line2Words.join(" ")).width;
      let cursor2 = WIDTH * 0.5 - total2W * 0.5;
      line2Words.forEach((word, i) => {
        const wStart = 10.36 + i * 0.05;
        const p = smoothstep(wStart, wStart + 0.34, t);
        if (p > 0) {
          ctx.save();
          ctx.globalAlpha = p;
          const blurPx = 12 * (1 - p);
          if (blurPx > 0.2) ctx.filter = `blur(${blurPx.toFixed(1)}px)`;
          ctx.fillStyle = "#8b8b92";
          ctx.fillText(word, cursor2, 238 + 16 * (1 - p));
          ctx.restore();
        }
        cursor2 += ctx.measureText(`${word} `).width;
      });
      ctx.restore();
    }

    ctx.restore();
  }, []);

  useEffect(() => {
    // Expose deterministic seek(t) on window for Playwright frame-by-frame capture
    (window as unknown as { seek?: (t: number) => void }).seek = (t: number) => {
      const clamped = clamp(t, 0, DURATION);
      timeRef.current = clamped;
      setTime(clamped);
      renderFrame(clamped);
    };

    renderFrame(timeRef.current);
  }, [renderFrame]);

  useEffect(() => {
    if (scrollDriven) {
      let rafId = 0;
      const updateFromScroll = () => {
        rafId = 0;
        const el = containerRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        // Map scroll through the element from 0s (when top enters lower-mid viewport) to 14.5s
        const progress = clamp((vh * 0.72 - rect.top) / (rect.height + vh * 0.45), 0, 1);
        const targetTime = progress * DURATION;
        timeRef.current = targetTime;
        setTime(targetTime);
        renderFrame(targetTime);
      };

      const onScroll = () => {
        if (!rafId) rafId = requestAnimationFrame(updateFromScroll);
      };

      updateFromScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll, { passive: true });

      return () => {
        if (rafId) cancelAnimationFrame(rafId);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
      };
    }

    playingRef.current = playing;
    if (!playing) {
      if (lastRafRef.current) cancelAnimationFrame(lastRafRef.current);
      return;
    }

    let prev = performance.now();
    const tick = (now: number) => {
      if (!playingRef.current) return;
      const dt = (now - prev) / 1000;
      prev = now;
      const next = (timeRef.current + dt) % DURATION;
      timeRef.current = next;
      setTime(next);
      renderFrame(next);
      lastRafRef.current = requestAnimationFrame(tick);
    };
    lastRafRef.current = requestAnimationFrame(tick);

    return () => {
      if (lastRafRef.current) cancelAnimationFrame(lastRafRef.current);
    };
  }, [playing, scrollDriven, renderFrame]);

  function jumpTo(t: number) {
    setPlaying(false);
    timeRef.current = t;
    setTime(t);
    renderFrame(t);
  }

  return (
    <div ref={containerRef} className={compact ? "space-y-3" : "space-y-6"}>
      <div
        className={
          frameless
            ? "w-full overflow-hidden"
            : compact
              ? "overflow-hidden rounded-[28px] border border-[var(--border-hairline)] bg-[#f5f7f9] p-1.5 shadow-[0_24px_60px_-18px_rgba(26,33,51,0.14)]"
              : "studio-hero-card overflow-hidden p-2 sm:p-3"
        }
      >
        <canvas
          ref={canvasRef}
          width={WIDTH}
          height={HEIGHT}
          className={
            frameless
              ? "aspect-[5/4] w-full bg-transparent"
              : compact
                ? "aspect-[5/4] w-full rounded-[22px] bg-[#f5f7f9]"
                : "aspect-[5/4] w-full rounded-[30px] bg-[#f5f7f9]"
          }
        />
      </div>

      {/* Deterministic Playback & Stills Controls */}
      {!chromeless && (
        <div
          className={
            compact
              ? "flex flex-col gap-2.5 rounded-2xl border border-[var(--border-hairline)] bg-[#f9fbfb] px-4 py-3"
              : "studio-card flex flex-col gap-4 p-5 sm:p-6"
          }
        >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--ink-primary)] px-5 py-2 text-sm font-medium text-white"
            >
              {playing ? (
                <>
                  <Pause size={16} weight="fill" aria-hidden="true" />
                  Pause
                </>
              ) : (
                <>
                  <Play size={16} weight="fill" aria-hidden="true" />
                  Play 14.5s
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                timeRef.current = 0;
                setTime(0);
                setPlaying(true);
              }}
              aria-label="Restart fly-over"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-[#f2f3f6] text-[var(--ink-primary)] hover:bg-slate-200/70"
            >
              <ArrowCounterClockwise size={18} weight="bold" aria-hidden="true" />
            </button>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs text-[var(--ink-secondary)]">
            <BrandMark size={18} />
            <span>
              {time.toFixed(2)}s / {DURATION.toFixed(1)}s • 1440×1152
            </span>
          </div>
        </div>

        <input
          type="range"
          min={0}
          max={DURATION}
          step={0.01}
          value={time}
          aria-label="Scrub 3D fly-over timeline"
          onChange={(e) => jumpTo(parseFloat(e.target.value))}
          className="w-full accent-[#111318]"
        />

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-secondary)]">
            <Camera size={14} weight="duotone" aria-hidden="true" />
            Key stills:
          </span>
          {STILL_TIMESTAMPS.map((ts) => (
            <button
              key={ts}
              type="button"
              onClick={() => jumpTo(ts)}
              className={`min-h-[36px] rounded-full px-3 py-1 font-mono text-xs font-medium transition-colors ${
                Math.abs(time - ts) < 0.08
                  ? "bg-[var(--ink-primary)] text-white"
                  : "bg-[#f9fbfb] text-[var(--ink-primary)] ring-1 ring-[var(--border-hairline)] hover:bg-white"
              }`}
            >
              {ts}s
            </button>
          ))}
        </div>
      </div>
      )}
    </div>
  );
}
