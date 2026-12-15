"use client";

import { useEffect, useRef } from "react";
import styles from "./AboutAthersoft.module.css";

type OrbitConfig = {
  radius: number;
  inclination: number;
  node: number;
  speed: number;
  actions: string[];
};

// Adjust orbit geometry, speed, and labels to change the homepage atom illustration.
const orbits: OrbitConfig[] = [
  { radius: 0.3, inclination: 72, node: 15, speed: 0.95, actions: ["Site visit", "Sign-up"] },
  { radius: 0.44, inclination: 58, node: 118, speed: -0.7, actions: ["Order placed", "Payment"] },
  { radius: 0.58, inclination: 64, node: 62, speed: 0.52, actions: ["Email opened", "App install"] },
  { radius: 0.72, inclination: 48, node: 150, speed: -0.38, actions: ["Support chat", "New lead"] },
];

const gold = "119, 166, 255";
const degrees = (value: number) => (value * Math.PI) / 180;
const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

type Electron = {
  label: string;
  orbit: OrbitConfig;
  phase: number;
  ping: number;
  wasFront: boolean;
};

function createElectrons(): Electron[] {
  return orbits.flatMap((orbit, orbitIndex) =>
    orbit.actions.map((label, index) => ({
      label,
      orbit,
      phase: (index / orbit.actions.length) * Math.PI * 2 + orbitIndex * 0.9,
      ping: 0,
      wasFront: false,
    })),
  );
}

function AtomCanvas() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!wrap || !canvas || !context) return;
    const pointerTarget = wrap.closest<HTMLElement>(".hero") ?? wrap;
    const displayFont = getComputedStyle(
      pointerTarget.querySelector("h1") ?? wrap,
    ).fontFamily;

    const electrons = createElectrons();
    let width = 0;
    let height = 0;
    let animationFrame = 0;
    let visible = true;
    let lastFrame = performance.now();
    let clock = 0;

    const target = { yaw: 0, pitch: 0 };
    const current = { yaw: 0, pitch: 0 };

    const frame = (time: number) => {
      const radius = Math.min(width, height) / 2;
      const orbitScale = 1 + 0.3 * clamp((width - 380) / 100, 0, 1);
      const orbitRadius = radius * orbitScale;
      const yaw = current.yaw + time * 0.16;
      const pitch = current.pitch + 0.55;
      const cosYaw = Math.cos(yaw);
      const sinYaw = Math.sin(yaw);
      const cosPitch = Math.cos(pitch);
      const sinPitch = Math.sin(pitch);
      const focalLength = orbitRadius * 4;
      const centerX = width / 2;
      const centerY = height / 2;

      const point = (orbit: OrbitConfig, angle: number) => {
        const orbitExtent = orbit.radius * orbitRadius;
        let x = Math.cos(angle) * orbitExtent;
        let y = Math.sin(angle) * orbitExtent;
        let z = 0;
        const cosInclination = Math.cos(degrees(orbit.inclination));
        const sinInclination = Math.sin(degrees(orbit.inclination));
        [y, z] = [
          y * cosInclination - z * sinInclination,
          y * sinInclination + z * cosInclination,
        ];
        const cosNode = Math.cos(degrees(orbit.node));
        const sinNode = Math.sin(degrees(orbit.node));
        [x, y] = [x * cosNode - y * sinNode, x * sinNode + y * cosNode];
        [x, z] = [x * cosYaw + z * sinYaw, -x * sinYaw + z * cosYaw];
        [y, z] = [y * cosPitch - z * sinPitch, y * sinPitch + z * cosPitch];
        const scale = focalLength / (focalLength - z);

        return {
          x: centerX + x * scale,
          y: centerY + y * scale,
          z,
          scale,
          depth: clamp((z / (0.75 * orbitRadius) + 1) / 2, 0, 1),
        };
      };

      return { radius, centerX, centerY, point };
    };

    const draw = () => {
      const { radius, centerX, centerY, point } = frame(clock);
      context.clearRect(0, 0, width, height);

      const drawOrbits = (front: boolean) => {
        for (const orbit of orbits) {
          const segments = 110;
          let previous = point(orbit, 0);

          for (let index = 1; index <= segments; index += 1) {
            const next = point(orbit, (index / segments) * Math.PI * 2);
            const isFront = (next.z + previous.z) / 2 >= 0;

            if (isFront === front) {
              const depth = (next.depth + previous.depth) / 2;
              context.strokeStyle = `rgba(${gold}, ${0.07 + 0.2 * depth})`;
              context.lineWidth = 0.8 + 0.6 * depth;
              context.beginPath();
              context.moveTo(previous.x, previous.y);
              context.lineTo(next.x, next.y);
              context.stroke();
            }

            previous = next;
          }
        }
      };

      const drawElectrons = (front: boolean) => {
        const items = electrons
          .map((electron) => {
            const angle = electron.phase + electron.orbit.speed * clock;
            return { electron, angle, position: point(electron.orbit, angle) };
          })
          .filter(({ position }) => (position.z >= 0) === front)
          .sort((a, b) => a.position.z - b.position.z);
        const fontSize = Math.max(9, radius * 0.036) * 1.15;

        for (const { electron, angle, position } of items) {
          const direction = Math.sign(electron.orbit.speed);
          const dotRadius = (2.6 + 2.2 * position.depth) * position.scale * (radius / 290) * 1.15;

          if (front) {
            const tether = context.createLinearGradient(centerX, centerY, position.x, position.y);
            tether.addColorStop(0, `rgba(${gold}, 0)`);
            tether.addColorStop(1, `rgba(${gold}, ${0.05 + 0.12 * position.depth})`);
            context.strokeStyle = tether;
            context.lineWidth = 1;
            context.beginPath();
            context.moveTo(centerX, centerY);
            context.lineTo(position.x, position.y);
            context.stroke();
          }

          for (let trailIndex = 14; trailIndex >= 1; trailIndex -= 1) {
            const trail = point(electron.orbit, angle - direction * trailIndex * 0.045);
            const fade = 1 - trailIndex / 15;
            context.fillStyle = `rgba(${gold}, ${0.32 * fade * (0.4 + 0.6 * trail.depth)})`;
            context.beginPath();
            context.arc(trail.x, trail.y, dotRadius * fade * 0.85, 0, Math.PI * 2);
            context.fill();
          }

          const glow = context.createRadialGradient(
            position.x,
            position.y,
            0,
            position.x,
            position.y,
            dotRadius * 5,
          );
          glow.addColorStop(0, `rgba(${gold}, ${0.45 * (0.4 + 0.6 * position.depth)})`);
          glow.addColorStop(1, `rgba(${gold}, 0)`);
          context.fillStyle = glow;
          context.beginPath();
          context.arc(position.x, position.y, dotRadius * 5, 0, Math.PI * 2);
          context.fill();

          context.fillStyle = `rgba(244, 239, 227, ${0.55 + 0.45 * position.depth})`;
          context.beginPath();
          context.arc(position.x, position.y, dotRadius, 0, Math.PI * 2);
          context.fill();

          if (electron.ping > 0) {
            context.strokeStyle = `rgba(${gold}, ${electron.ping * 0.7})`;
            context.lineWidth = 1.2;
            context.beginPath();
            context.arc(
              position.x,
              position.y,
              dotRadius + (1 - electron.ping) * radius * 0.09,
              0,
              Math.PI * 2,
            );
            context.stroke();
          }

          const labelSize = fontSize * (0.85 + 0.2 * position.depth);
          context.font = `500 ${labelSize}px ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif`;
          const textWidth = context.measureText(electron.label).width;
          const paddingX = labelSize * 0.6;
          const badgeHeight = labelSize * 1.7;
          const badgeWidth = textWidth + paddingX * 2;
          let badgeX = position.x + dotRadius + 8;
          if (badgeX + badgeWidth > width - 6) {
            badgeX = position.x - dotRadius - 8 - badgeWidth;
          }
          badgeX = clamp(badgeX, 6, width - badgeWidth - 6);
          const badgeY = clamp(position.y - badgeHeight / 2, 6, height - badgeHeight - 6);

          context.globalAlpha = 0.4 + 0.6 * position.depth;
          context.fillStyle = "rgba(7, 13, 28, 0.88)";
          context.strokeStyle = `rgba(${gold}, 0.45)`;
          context.lineWidth = 1;
          context.beginPath();
          context.roundRect(badgeX, badgeY, badgeWidth, badgeHeight, badgeHeight / 2);
          context.fill();
          context.stroke();
          context.fillStyle = "#f4efe3";
          context.textBaseline = "middle";
          context.textAlign = "left";
          context.fillText(electron.label, badgeX + paddingX, badgeY + badgeHeight / 2 + 0.5);
          context.globalAlpha = 1;
        }
      };

      const drawNucleus = () => {
        const breathe = 1 + Math.sin(clock * 1.6) * 0.085;
        const halo = context.createRadialGradient(
          centerX,
          centerY,
          0,
          centerX,
          centerY,
          radius * 0.48 * breathe,
        );
        halo.addColorStop(0, "rgba(201, 169, 106, 0.2)");
        halo.addColorStop(0.55, "rgba(150, 115, 58, 0.08)");
        halo.addColorStop(1, "rgba(150, 115, 58, 0)");
        context.fillStyle = halo;
        context.beginPath();
        context.arc(centerX, centerY, radius * 0.48 * breathe, 0, Math.PI * 2);
        context.fill();

        context.save();
        context.translate(centerX, centerY);
        context.rotate(clock * 0.12);
        context.setLineDash([1.5, 4.5]);
        context.strokeStyle = `rgba(${gold}, 0.4)`;
        context.lineWidth = 1;
        context.beginPath();
        context.arc(0, 0, radius * 0.22 * breathe, 0, Math.PI * 2);
        context.stroke();
        context.restore();

        context.save();
        context.shadowColor = "rgba(201, 169, 106, 0.38)";
        context.shadowBlur = radius * 0.09;
        context.fillStyle = "#77a6ff";
        context.font = `700 ${radius * 0.39 * breathe}px ${displayFont}`;
        context.textAlign = "center";
        context.textBaseline = "middle";
        context.fillText("A", centerX, centerY + radius * 0.015);
        context.restore();
      };

      drawOrbits(false);
      drawElectrons(false);
      drawNucleus();
      drawOrbits(true);
      drawElectrons(true);
    };

    const resize = () => {
      const bounds = wrap.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const tick = (now: number) => {
      animationFrame = requestAnimationFrame(tick);
      if (!visible) {
        lastFrame = now;
        return;
      }

      const delta = Math.min((now - lastFrame) / 1000, 0.05);
      lastFrame = now;
      clock += delta;
      current.yaw += (target.yaw - current.yaw) * 0.10;
      current.pitch += (target.pitch - current.pitch) * 0.10;

      const { point } = frame(clock);
      for (const electron of electrons) {
        const position = point(
          electron.orbit,
          electron.phase + electron.orbit.speed * clock,
        );
        const isFront = position.z >= 0;
        if (isFront && !electron.wasFront) electron.ping = 1;
        electron.wasFront = isFront;
        electron.ping = Math.max(0, electron.ping - delta * 0.9);
      }

      draw();
    };

    const onPointerMove = (event: PointerEvent) => {
      const bounds = pointerTarget.getBoundingClientRect();
      const normalizedX = (event.clientX - bounds.left) / bounds.width - 0.5;
      const normalizedY = (event.clientY - bounds.top) / bounds.height - 0.5;
      target.yaw = normalizedX * 0.9;
      target.pitch = normalizedY * 0.6;
    };

    const onPointerLeave = () => {
      target.yaw = 0;
      target.pitch = 0;
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(wrap);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    }, { threshold: 0.05 });
    visibilityObserver.observe(wrap);

    resize();
    pointerTarget.addEventListener("pointermove", onPointerMove);
    pointerTarget.addEventListener("pointerleave", onPointerLeave);
    animationFrame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      pointerTarget.removeEventListener("pointermove", onPointerMove);
      pointerTarget.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <div ref={wrapRef} className={styles.visual}>
      <canvas
        ref={canvasRef}
        className={styles.canvas}
        role="img"
        aria-label="Athersoft as the nucleus of a digital business, with site visits, sign-ups, orders, payments, emails, app installs, support chats and new leads orbiting as electrons."
      />
    </div>
  );
}

export function AtomVisual() {
  return <AtomCanvas />;
}

/** Brand-story section that pairs the Athersoft positioning with the atom canvas. */
export default function AboutAthersoft() {
  return (
    <section className={styles.section} id="about" aria-labelledby="about-athersoft-title">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowLine} aria-hidden="true" />
            Built around the way you work
          </p>
          <h2 id="about-athersoft-title" className={styles.title}>
            The best solution starts by understanding your business.
          </h2>
          <p className={styles.body}>
            Every business has its own way of doing things—and its own little workarounds. We take
            time to understand both: where customers get stuck, where work gets repeated, and what
            your team wishes happened more smoothly.
            <br />
            Then we bring the right pieces together into a solution made for you. Not technology for
            its own sake, and not a template with your logo on it. Just thoughtful, practical work
            that helps the whole experience feel easier, with support from the first conversation
            through launch and beyond.
          </p>
          <a href="#contact" className={styles.cta}>
            Tell us what could work better
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M5 12h14M13 6l6 6-6 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
