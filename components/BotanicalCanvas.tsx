"use client";

import { useEffect, useRef } from "react";
import type { Specimen } from "@/lib/cipher";

const turn = Math.PI * 2;
const golden = Math.PI * (3 - Math.sqrt(5));
const palettes = {
  rose: ["#350e1b", "#a83549", "#e3898b"],
  peony: ["#683c48", "#d1959d", "#ffe5cb"],
  sunflower: ["#6c3814", "#cf871f", "#ffdc77"],
  lily: ["#777751", "#d8ceb0", "#fff4db"],
};
type Ink = CanvasRenderingContext2D;
type Particle = { x: number; y: number; dx: number; dy: number; life: number; age: number; size: number; petal: boolean };

function petal(ctx: Ink, x: number, y: number, angle: number, length: number, width: number, palette: string[], shape: Specimen, index: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  const shade = ctx.createLinearGradient(0, 0, width * .54, -length);
  shade.addColorStop(0, palette[0]);
  shade.addColorStop(.58 + Math.sin(index * 2.4) * .14, palette[1]);
  shade.addColorStop(1, palette[2]);
  ctx.fillStyle = shade;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  if (shape === "sunflower" || shape === "lily") {
    ctx.bezierCurveTo(-width, -length * .52, -width * .8, -length * .91, width * .13, -length);
    ctx.bezierCurveTo(width * 1.1, -length * .66, width * .78, -length * .2, 0, 0);
  } else {
    ctx.bezierCurveTo(-width * .72, -length * .24, -width * 1.18, -length * .79, -width * .68, -length * .94);
    const folds = shape === "peony" ? 24 : 15;
    for (let i = 0; i <= folds; i++) {
      const t = i / folds;
      const edge = Math.sin(t * Math.PI) * (.075 + (shape === "peony" ? .028 : .009) * Math.sin(t * 36 + index));
      ctx.lineTo((t * 1.42 - .68) * width, -length * (.94 + edge));
    }
    ctx.bezierCurveTo(width * 1.12, -length * .83, width * .6, -length * .22, 0, 0);
  }
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = palette[2] + "47";
  ctx.lineWidth = .65;
  ctx.stroke();
  if (shape !== "sunflower") {
    ctx.strokeStyle = palette[2] + "21";
    ctx.beginPath();
    ctx.moveTo(0, -length * .17);
    ctx.quadraticCurveTo(-width * .3, -length * .55, -width * .13, -length * .91);
    ctx.stroke();
  }
  ctx.restore();
}

function leaf(ctx: Ink, x: number, y: number, angle: number, length: number, width: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  const green = ctx.createLinearGradient(-width, 0, width, 0);
  green.addColorStop(0, "#24372d");
  green.addColorStop(.55, "#536348");
  green.addColorStop(1, "#778064");
  ctx.fillStyle = green;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(-width * 1.4, -length * .4, -width * .74, -length * .8, 0, -length);
  ctx.bezierCurveTo(width, -length * .76, width, -length * .3, 0, 0);
  ctx.fill();
  ctx.strokeStyle = "#a1a18168";
  ctx.lineWidth = .65;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(width * .24, -length * .45, 0, -length);
  for (let i = 2; i < 8; i++) {
    const t = i / 10;
    ctx.moveTo(width * .48 * t * (1 - t), -length * t);
    ctx.lineTo(width * .59 * Math.sin(t * Math.PI) * (i % 2 ? 1 : -1), -length * (t + .14));
  }
  ctx.stroke();
  ctx.restore();
}

function flower(ctx: Ink, specimen: Specimen, scale: number) {
  const palette = palettes[specimen];
  if (specimen === "lily") {
    ctx.save();
    ctx.scale(scale, scale);
    for (const index of [1, 3, 5, 0, 2, 4]) {
      const angle = index * turn / 6 + .16;
      petal(ctx, Math.sin(angle) * 4, -Math.cos(angle) * 4, angle,
        79 + Math.sin(index * 1.7) * 11, index % 2 ? 23 : 31, palette, specimen, index);
    }
    for (let index = 0; index < 6; index++) {
      const angle = index * turn / 6 + .44;
      ctx.save();
      ctx.rotate(angle);
      ctx.strokeStyle = "#b4a267";
      ctx.lineWidth = 1.65;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(-2, -15, 5, -29);
      ctx.stroke();
      ctx.fillStyle = index % 2 ? "#8f502b" : "#b8773e";
      ctx.beginPath();
      ctx.ellipse(5, -29, 6, 2.6, -.57, 0, turn);
      ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = "#a5a774";
    ctx.beginPath();
    ctx.ellipse(0, 0, 4.5, 3.1, .2, 0, turn);
    ctx.fill();
    ctx.restore();
    return;
  }
  if (specimen === "sunflower") {
    for (let i = 0; i < 42; i++) {
      const angle = i * turn / 42;
      const length = (i % 2 ? 43 : 66) + Math.sin(i * 7) * 7;
      petal(ctx, Math.sin(angle) * 34 * scale, -Math.cos(angle) * 34 * scale, angle, length * scale, 10.5 * scale, palette, specimen, i);
    }
    ctx.fillStyle = "#3b271d";
    ctx.beginPath();
    ctx.arc(0, 0, 40 * scale, 0, turn);
    ctx.fill();
    for (let i = 0; i < 440; i++) {
      const radius = Math.sqrt(i / 440) * 39 * scale;
      ctx.fillStyle = ["#63432a", "#936633", "#bc904c", "#513523", "#745030"][i % 5];
      ctx.beginPath();
      ctx.ellipse(Math.cos(i * golden) * radius, Math.sin(i * golden) * radius, 1.15 * scale, 1.65 * scale, i * golden, 0, turn);
      ctx.fill();
    }
    return;
  }
  const peony = specimen === "peony";
  const count = peony ? 70 : 58;
  for (let i = count; i >= 0; i--) {
    const t = Math.sqrt(i / count);
    const angle = i * golden;
    const radius = t * (peony ? 48 : 43) * scale;
    const length = (9 + t * (peony ? 51 : 46) + Math.sin(i * 8.2) * 4) * scale;
    petal(ctx, Math.sin(angle) * radius * .62, -Math.cos(angle) * radius * .62, angle + Math.sin(i * .91) * .4, length, length * (peony ? .55 : .56), palette, specimen, i);
  }
}

export default function BotanicalCanvas({ specimen, active = true }: { specimen: Specimen; active?: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvas.current;
    const ctx = element?.getContext("2d");
    if (!element || !ctx || !active) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0, height = 0, dpr = 1, frame = 0, last = 0, started = 0;
    let particles: Particle[] = [];
    let previousBurst = 0;
    const motes = Array.from({ length: 36 }, (_, i) => ({ x: (i * .618) % 1, y: (i * .371) % 1, phase: i * 4.2 }));
    const observer = new ResizeObserver(() => {
      width = element.clientWidth;
      height = element.clientHeight;
      dpr = window.devicePixelRatio || 1;
      element.width = Math.round(width * dpr);
      element.height = Math.round(height * dpr);
    });
    observer.observe(element);

    function burst(event: PointerEvent) {
      if (motion.matches) return;
      const now = performance.now();
      if (event.type === "pointermove" && (!event.buttons || now - previousBurst < 42)) return;
      previousBurst = now;
      const rect = element!.getBoundingClientRect();
      for (let i = 0; i < (event.type === "pointerdown" ? 16 : 4); i++) {
        particles.push({ x: event.clientX - rect.left, y: event.clientY - rect.top, dx: (Math.random() - .5) * 83, dy: -Math.random() * 82, life: 1.2 + Math.random() * 1.4, age: 0, size: 1 + Math.random() * 4, petal: i % 3 === 0 });
      }
      particles = particles.slice(-180);
    }
    element.addEventListener("pointerdown", burst);
    element.addEventListener("pointermove", burst);

    function paint(now: number) {
      if (!ctx) return;
      started ||= now;
      const time = motion.matches ? 0 : (now - started) / 1000;
      const dt = Math.min(.04, (now - (last || now)) / 1000);
      last = now;
      const bloom = motion.matches ? 1 : 1 - (1 - Math.min(1, time / 2.1)) ** 3;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      const unit = Math.min(width / 490, height / 555);
      const x = width * .5;
      const base = height * .82;
      const top = base - 255 * unit * bloom;
      const sway = (Math.sin(time * 1.03) * 9 + Math.sin(time * .41) * 6) * unit;
      for (const mote of motes) {
        ctx.fillStyle = `rgba(208,175,119,${.1 + .09 * (1 + Math.sin(time + mote.phase))})`;
        ctx.beginPath();
        ctx.arc((mote.x * width + Math.sin(time * .32 + mote.phase) * 14 + width) % width, (mote.y * height - time * (2 + mote.x) % height + height) % height, .65 + mote.x * .75, 0, turn);
        ctx.fill();
      }
      if (unit > 0) {
        ctx.save();
        ctx.translate(x, base);
        ctx.scale(unit, unit);
        ctx.lineWidth = 2.8;
        ctx.strokeStyle = "#798162";
        ctx.beginPath();
        ctx.moveTo(-16, 0);
        ctx.bezierCurveTo(20 * bloom, -95 * bloom, -21 * bloom, -170 * bloom, sway / unit, (top - base) / unit);
        ctx.stroke();
        for (let i = 0; i < 5; i++) {
          const growth = Math.max(.01, Math.min(1, bloom * 1.6 - i * .14));
          const side = i % 2 ? 1 : -1;
          const y = -(37 + i * 36) * bloom;
          const thin = specimen === "lily";
          leaf(ctx, Math.sin(i * 1.2) * 7, y, side * (1.04 + .12 * Math.sin(i + time)), (thin ? 69 : 91 - i * 8) * growth, (thin ? 6 : 21 - i * 2) * growth);
        }
        ctx.translate(sway / unit, (top - base) / unit);
        ctx.rotate(sway / unit * .008);
        flower(ctx, specimen, Math.max(.001, Math.min(1, (bloom - .13) / .87)));
        ctx.restore();
      }
      particles = particles.filter((particle) => particle.age < particle.life);
      for (const particle of particles) {
        particle.age += dt;
        particle.dx = particle.dx * Math.exp(-dt * 1.5) + Math.sin(time + particle.y) * dt * 15;
        particle.dy = particle.dy * Math.exp(-dt * .7) + dt * 30;
        particle.x += particle.dx * dt;
        particle.y += particle.dy * dt;
        ctx.globalAlpha = Math.max(0, 1 - particle.age / particle.life) * .75;
        ctx.fillStyle = particle.petal ? palettes[specimen][1] : "#e9c990";
        ctx.beginPath();
        ctx.ellipse(particle.x, particle.y, particle.size, particle.size * .52, particle.age * 2 + particle.size, 0, turn);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      frame = requestAnimationFrame(paint);
    }
    frame = requestAnimationFrame(paint);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      element.removeEventListener("pointerdown", burst);
      element.removeEventListener("pointermove", burst);
    };
  }, [specimen, active]);

  return <canvas ref={canvas} className="botanical-canvas" aria-label={`Animated ${specimen} illustration`} role="img" />;
}
