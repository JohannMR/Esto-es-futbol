"use client";

import { useEffect, useRef, useState } from "react";
import { useStadiumAudio } from "@/components/providers/AudioContextProvider";
import styles from "./PenaltyGame.module.css";

type ShotResult = "ready" | "charging" | "flying" | "goal" | "saved" | "miss";

export default function PenaltyGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [started, setStarted] = useState(false);
  const [goals, setGoals] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [streak, setStreak] = useState(0);
  const [celebrate, setCelebrate] = useState(false);
  const [banner, setBanner] = useState<string>(
    "Apunta con el mouse o dedo, mantén presionado para potencia y suelta (mueve un poco al soltar para dar comba)."
  );

  const { playWhistle, playKick, playNetGoal, playPostHit, playCheer } =
    useStadiumAudio();

  const audioRef = useRef({
    playWhistle,
    playKick,
    playNetGoal,
    playPostHit,
    playCheer,
  });
  audioRef.current = {
    playWhistle,
    playKick,
    playNetGoal,
    playPostHit,
    playCheer,
  };

  const streakRef = useRef(0);
  streakRef.current = streak;

  const stateRef = useRef({
    status: "ready" as ShotResult,
    aimX: 0.5,
    aimY: 0.36,
    lastAimX: 0.5,
    curve: 0,
    power: 0,
    charging: false,
    trail: [] as Array<{ x: number; y: number; alpha: number }>,
    ball: {
      x: 0.5,
      y: 0.86,
      scale: 1,
      targetX: 0.5,
      targetY: 0.36,
      progress: 0,
    },
    keeper: { x: 0.5, y: 0.43, diveX: 0.5, dir: 1, tilt: 0 },
    netRipple: 0,
    shake: 0,
    resultTimer: 0,
  });

  const resetRound = () => {
    const s = stateRef.current;
    s.status = "ready";
    s.power = 0;
    s.charging = false;
    s.curve = 0;
    s.trail = [];
    s.ball = {
      x: 0.5,
      y: 0.86,
      scale: 1,
      targetX: 0.5,
      targetY: 0.36,
      progress: 0,
    };
    s.keeper.diveX = 0.5;
    s.keeper.tilt = 0;
    s.netRipple = 0;
    s.shake = 0;
    setCelebrate(false);
  };

  const handleStart = () => {
    setStarted(true);
    audioRef.current.playWhistle();
  };

  const handleResetSeries = () => {
    setGoals(0);
    setAttempts(0);
    setStreak(0);
    setBanner("Nueva tanda iniciada. ¡Apunta a las escuadras para +2!");
    audioRef.current.playWhistle();
    resetRound();
  };

  useEffect(() => {
    if (!started) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let lastTime = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(320, Math.floor(rect.width * dpr));
      canvas.height = Math.max(240, Math.floor(rect.height * dpr));
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = (now: number) => {
      rafId = requestAnimationFrame(draw);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const w = canvas.width;
      const h = canvas.height;
      const s = stateRef.current;

      if (s.status === "charging" && s.charging) {
        s.power = Math.min(1, s.power + dt * 1.15);
      }

      // Keeper patrol (faster when streak >= 3)
      const keeperPatrolSpeed = streakRef.current >= 3 ? 0.44 : 0.28;
      if (s.status === "ready" || s.status === "charging") {
        s.keeper.x += s.keeper.dir * dt * keeperPatrolSpeed;
        if (s.keeper.x > 0.64) {
          s.keeper.x = 0.64;
          s.keeper.dir = -1;
        } else if (s.keeper.x < 0.36) {
          s.keeper.x = 0.36;
          s.keeper.dir = 1;
        }
      }

      // Ball flight with curve
      if (s.status === "flying") {
        s.ball.progress = Math.min(1, s.ball.progress + dt * 2.05);
        const t = s.ball.progress;
        const ease = 1 - Math.pow(1 - t, 2.2);
        const curveOffset = Math.sin(t * Math.PI) * s.curve * 0.14;
        s.ball.x = 0.5 + (s.ball.targetX - 0.5) * ease + curveOffset;
        s.ball.y =
          0.86 + (s.ball.targetY - 0.86) * ease - Math.sin(t * Math.PI) * 0.08;
        s.ball.scale = 1 - ease * 0.62;

        s.trail.push({ x: s.ball.x, y: s.ball.y, alpha: 0.85 });
        if (s.trail.length > 14) s.trail.shift();

        // Keeper dive
        const diveSpeed = streakRef.current >= 3 ? 8.5 : 6.2;
        s.keeper.x += (s.keeper.diveX - s.keeper.x) * Math.min(1, dt * diveSpeed);
        s.keeper.tilt = (s.keeper.diveX - 0.5) * 1.8;

        if (t >= 1) {
          const finalX = s.ball.targetX;
          const finalY = s.ball.targetY;
          const goalLeft = 0.24;
          const goalRight = 0.76;
          const goalTop = 0.22;
          const goalBottom = 0.49;

          const hitPost =
            (Math.abs(finalX - goalLeft) < 0.018 ||
              Math.abs(finalX - goalRight) < 0.018) &&
            finalY >= goalTop &&
            finalY <= goalBottom;

          const inGoal =
            finalX > goalLeft + 0.01 &&
            finalX < goalRight - 0.01 &&
            finalY >= goalTop &&
            finalY <= goalBottom;

          const keeperReach =
            Math.abs(finalX - s.keeper.x) < 0.085 && finalY > 0.27;

          setAttempts((a) => a + 1);
          if (hitPost) {
            s.status = "miss";
            setStreak(0);
            audioRef.current.playPostHit();
            setBanner("¡AL PALO! Sonó el metal en todo el estadio.");
          } else if (!inGoal) {
            s.status = "miss";
            setStreak(0);
            setBanner("¡AFUERA! Demasiada potencia o ángulo abierto.");
          } else if (keeperReach) {
            s.status = "saved";
            setStreak(0);
            setBanner("¡ATAJADA DEL ARQUERO! Intenta con más comba.");
          } else {
            s.status = "goal";
            s.netRipple = 1;
            s.shake = 1;
            setCelebrate(true);

            // Check corner targets ("Escuadras")
            const topLeft =
              Math.hypot(finalX - 0.28, finalY - 0.26) < 0.055;
            const topRight =
              Math.hypot(finalX - 0.72, finalY - 0.26) < 0.055;
            const bonus = topLeft || topRight ? 2 : 1;

            setGoals((g) => g + bonus);
            setStreak((st) => st + 1);
            audioRef.current.playNetGoal();
            audioRef.current.playCheer();
            setBanner(
              bonus === 2
                ? "¡GOLAZO A LA ESCUADRA! +2 PUNTOS EXTRA."
                : "¡GOOOOL! Imparable al fondo de la red."
            );
          }
          s.resultTimer = 1.55;
        }
      }

      if (s.status === "goal" || s.status === "saved" || s.status === "miss") {
        s.netRipple = Math.max(0, s.netRipple - dt * 0.7);
        s.shake = Math.max(0, s.shake - dt * 2.5);
        s.resultTimer -= dt;
        if (s.resultTimer <= 0) {
          resetRound();
        }
      }

      // === RENDER ===
      ctx.save();
      if (s.shake > 0) {
        const mag = s.shake * 8;
        ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
      }

      ctx.clearRect(0, 0, w, h);

      // Night stadium sky
      const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.52);
      skyGrad.addColorStop(0, "#050811");
      skyGrad.addColorStop(1, "#0a1736");
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, h * 0.52);

      // Pitch grass
      const grassGrad = ctx.createLinearGradient(0, h * 0.48, 0, h);
      grassGrad.addColorStop(0, "#0b3b24");
      grassGrad.addColorStop(0.5, "#136137");
      grassGrad.addColorStop(1, "#0b3b24");
      ctx.fillStyle = grassGrad;
      ctx.fillRect(0, h * 0.48, w, h * 0.52);

      // Penalty box lines
      ctx.strokeStyle = "rgba(255,255,255,0.45)";
      ctx.lineWidth = Math.max(2, w * 0.0025);
      ctx.beginPath();
      ctx.moveTo(w * 0.12, h * 0.58);
      ctx.lineTo(w * 0.88, h * 0.58);
      ctx.lineTo(w * 0.96, h * 0.92);
      ctx.moveTo(w * 0.12, h * 0.58);
      ctx.lineTo(w * 0.04, h * 0.92);
      ctx.stroke();

      // Penalty spot
      ctx.fillStyle = "rgba(255,255,255,0.85)";
      ctx.beginPath();
      ctx.ellipse(w * 0.5, h * 0.87, w * 0.012, h * 0.008, 0, 0, Math.PI * 2);
      ctx.fill();

      // Goal frame & net
      const gx = w * 0.24;
      const gy = h * 0.22;
      const gw = w * 0.52;
      const gh = h * 0.27;

      ctx.strokeStyle = "rgba(255,255,255,0.22)";
      ctx.lineWidth = 1;
      const cols = 18;
      const rows = 8;
      const ripple = Math.sin(now * 0.028) * s.netRipple * (w * 0.018);
      for (let i = 0; i <= cols; i++) {
        const x = gx + (gw / cols) * i;
        ctx.beginPath();
        ctx.moveTo(x, gy);
        ctx.quadraticCurveTo(x + ripple, gy + gh * 0.5, x, gy + gh);
        ctx.stroke();
      }
      for (let j = 0; j <= rows; j++) {
        const y = gy + (gh / rows) * j;
        ctx.beginPath();
        ctx.moveTo(gx, y);
        ctx.quadraticCurveTo(gx + gw * 0.5, y + ripple * 0.6, gx + gw, y);
        ctx.stroke();
      }

      // Corner Targets ("Escuadras")
      [
        { x: w * 0.28, y: h * 0.26 },
        { x: w * 0.72, y: h * 0.26 },
      ].forEach((t) => {
        ctx.strokeStyle = "rgba(0, 212, 255, 0.55)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(t.x, t.y, w * 0.018, 0, Math.PI * 2);
        ctx.stroke();
      });

      // Goal posts
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = Math.max(4, w * 0.006);
      ctx.strokeRect(gx, gy, gw, gh);

      // Realistic Goalkeeper with outstretched arms & gloves
      ctx.save();
      const kx = s.keeper.x * w;
      const ky = s.keeper.y * h;
      const kh = h * 0.15;
      const kw = w * 0.042;
      ctx.translate(kx, ky);
      ctx.rotate(s.keeper.tilt);
      // Body
      ctx.fillStyle = "#0047ff";
      ctx.fillRect(-kw / 2, -kh * 0.6, kw, kh * 0.65);
      // Outstretched arms
      ctx.strokeStyle = "#00d4ff";
      ctx.lineWidth = Math.max(3, kw * 0.22);
      ctx.beginPath();
      ctx.moveTo(-kw * 1.35, -kh * 0.48);
      ctx.lineTo(kw * 1.35, -kh * 0.48);
      ctx.stroke();
      // Gloves
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(-kw * 1.4, -kh * 0.48, kw * 0.22, 0, Math.PI * 2);
      ctx.arc(kw * 1.4, -kh * 0.48, kw * 0.22, 0, Math.PI * 2);
      ctx.fill();
      // Head
      ctx.beginPath();
      ctx.arc(0, -kh * 0.74, kw * 0.34, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Aiming reticle
      if (s.status === "ready" || s.status === "charging") {
        const ax = s.aimX * w;
        const ay = s.aimY * h;
        ctx.strokeStyle = "#00d4ff";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(ax, ay, w * 0.02, 0, Math.PI * 2);
        ctx.stroke();

        ctx.setLineDash([6, 6]);
        ctx.strokeStyle = "rgba(0, 212, 255, 0.45)";
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.86);
        ctx.lineTo(ax, ay);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Luminous ball trail
      s.trail.forEach((pt, idx) => {
        const a = ((idx + 1) / s.trail.length) * 0.45;
        ctx.fillStyle = `rgba(0, 212, 255, ${a})`;
        ctx.beginPath();
        ctx.arc(pt.x * w, pt.y * h, Math.max(3, w * 0.012 * (idx / s.trail.length)), 0, Math.PI * 2);
        ctx.fill();
      });

      // Ball shadow & ball
      const bx = s.ball.x * w;
      const by = s.ball.y * h;
      const br = Math.max(8, w * 0.032 * s.ball.scale);

      ctx.fillStyle = "rgba(0,0,0,0.45)";
      ctx.beginPath();
      ctx.ellipse(bx, by + br * 0.9, br * 0.9, br * 0.35, 0, 0, Math.PI * 2);
      ctx.fill();

      const ballGrad = ctx.createRadialGradient(
        bx - br * 0.3,
        by - br * 0.3,
        br * 0.15,
        bx,
        by,
        br
      );
      ballGrad.addColorStop(0, "#ffffff");
      ballGrad.addColorStop(0.75, "#d7e3ff");
      ballGrad.addColorStop(1, "#0047ff");
      ctx.fillStyle = ballGrad;
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fill();

      // Power bar
      if (s.status === "charging" || s.power > 0) {
        const barW = w * 0.28;
        const barH = 12;
        const barX = (w - barW) / 2;
        const barY = h * 0.93;
        ctx.fillStyle = "rgba(5, 8, 17, 0.8)";
        ctx.fillRect(barX, barY, barW, barH);
        const pGrad = ctx.createLinearGradient(barX, 0, barX + barW, 0);
        pGrad.addColorStop(0, "#16a34a");
        pGrad.addColorStop(0.65, "#00d4ff");
        pGrad.addColorStop(1, "#ff3b5c");
        ctx.fillStyle = pGrad;
        ctx.fillRect(barX, barY, barW * s.power, barH);
        ctx.strokeStyle = "rgba(255,255,255,0.4)";
        ctx.lineWidth = 1;
        ctx.strokeRect(barX, barY, barW, barH);
      }

      ctx.restore();
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [started]);

  const updateAim = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const nx = Math.min(0.86, Math.max(0.14, (clientX - rect.left) / rect.width));
    const ny = Math.min(0.52, Math.max(0.16, (clientY - rect.top) / rect.height));
    stateRef.current.lastAimX = stateRef.current.aimX;
    stateRef.current.aimX = nx;
    stateRef.current.aimY = ny;
  };

  const startCharge = () => {
    const s = stateRef.current;
    if (s.status !== "ready") return;
    s.status = "charging";
    s.charging = true;
    s.power = 0.08;
  };

  const releaseShot = () => {
    const s = stateRef.current;
    if (s.status !== "charging") return;
    s.charging = false;
    s.status = "flying";
    audioRef.current.playKick();

    // Curve from slight horizontal movement at release
    const deltaX = s.aimX - s.lastAimX;
    s.curve = Math.max(-1, Math.min(1, deltaX * 25));

    const lift = s.power > 0.88 ? -0.14 : (0.5 - s.power) * 0.05;
    s.ball.targetX = s.aimX;
    s.ball.targetY = Math.max(0.1, s.aimY + lift);
    s.ball.progress = 0;

    const corners = [0.29, 0.5, 0.71];
    s.keeper.diveX = corners[Math.floor(Math.random() * corners.length)];
  };

  return (
    <section
      id="penaltis"
      className={styles.section}
      aria-labelledby="penalty-title"
    >
      <div className={styles.container}>
        <header className={styles.header}>
          <p className={styles.kicker}>04 / EXPERIENCIA INTERACTIVA</p>
          <h2 id="penalty-title" className={styles.title}>
            Desafío desde el Punto Penal — Juego Interactivo
          </h2>
        </header>

        {!started ? (
          <div className={styles.lobby}>
            <p className={styles.lobbyText}>
              Ponte frente al arco en primera persona. Apunta con el mouse o tu
              dedo, mantén presionado para cargar potencia y suelta para vencer
              al arquero.
            </p>
            <button
              type="button"
              className={styles.startBtn}
              onClick={handleStart}
            >
              Jugar Juego Interactivo · Patear Penalti
            </button>
          </div>
        ) : (
          <div className={styles.arena}>
            <div className={styles.scoreboard}>
              <span>
                Goles: <strong>{goals}</strong>
              </span>
              <span>
                Intentos: <strong>{attempts}</strong>
              </span>
              <span>
                Racha: <strong>{streak}</strong>
              </span>
              <button
                type="button"
                className={styles.resetBtn}
                onClick={handleResetSeries}
              >
                Reiniciar tanda
              </button>
            </div>

            <div className={styles.canvasWrap}>
              <canvas
                ref={canvasRef}
                className={styles.canvas}
                onPointerMove={(e) => updateAim(e.clientX, e.clientY)}
                onPointerDown={(e) => {
                  updateAim(e.clientX, e.clientY);
                  startCharge();
                }}
                onPointerUp={releaseShot}
                onPointerLeave={() => {
                  if (stateRef.current.status === "charging") releaseShot();
                }}
              />
              {celebrate && (
                <div className={styles.goalOverlay} aria-hidden="true">
                  ¡GOOOOL!
                </div>
              )}
            </div>

            <p className={styles.banner}>{banner}</p>
          </div>
        )}
      </div>
    </section>
  );
}
