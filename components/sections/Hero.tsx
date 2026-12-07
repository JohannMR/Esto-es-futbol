"use client";

import { useEffect, useRef, useState } from "react";
import Hero3DScene from "@/components/canvas/Hero3DScene";
import BrandLogo from "@/components/ui/BrandLogo";
import { useStadiumAudio } from "@/components/providers/AudioContextProvider";
import { heroPortals } from "@/data/heroPortals";
import { assetPath } from "@/data/appConfig";
import styles from "./Hero.module.css";

const [entrancePortal, elitePortal, cafeteraPortal] = heroPortals;

const VISOR_MOMENTS = [
  {
    id: "noche",
    tag: "01 · NOCHE DE FINAL",
    title: "La Noche de Estadio",
    subtitle: "Reflectores al 100% · Césped húmedo · Tensión en el túnel",
    image: entrancePortal.background,
    stat: "85,000 ESPECTADORES",
  },
  {
    id: "elite",
    tag: "02 · ÉLITE MUNDIAL",
    title: "Élite Mundial",
    subtitle: "Mbappé · Bellingham · Vinícius Jr. · Haaland",
    image: elitePortal.background,
    stat: "91+ MEDIA GLOBAL",
  },
  {
    id: "cafetero",
    tag: "03 · ORGULLO CAFETERO",
    title: "Orgullo Cafetero",
    subtitle: "Morelos #09 · Cardona #10 · Luis Díaz · James",
    image: cafeteraPortal.background,
    stat: "8 REFERENTES",
  },
];

const TICKER_ITEMS = [
  "NOCHE DE FINAL · REFLECTORES EN #00D4FF",
  "DESAFÍO DESDE EL PUNTO PENAL EN PRIMERA PERSONA",
  "TALENTO CAFETERO · MORELOS #09 & CARDONA #10",
  "ARQUITECTURA TÁCTICA 60FPS · CAPACITOR APK READY",
];

export default function Hero() {
  const stageRef = useRef<HTMLDivElement>(null);
  const visorRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const pulseTriggerRef = useRef(0);
  const [momentIdx, setMomentIdx] = useState(0);
  const { soundOn, toggleSound, playHover, playFlip, playKickoffPulse } =
    useStadiumAudio();

  const activeMoment = VISOR_MOMENTS[momentIdx];

  const handleKickoffPulse = () => {
    pulseTriggerRef.current = performance.now();
    playKickoffPulse();
  };

  const handleNextMoment = () => {
    playFlip();
    setMomentIdx((prev) => (prev + 1) % VISOR_MOMENTS.length);
  };

  const scrollToSection = (id: string) => {
    playHover();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    const handlePointerMove = (e: PointerEvent) => {
      if (isCoarse) return;
      const rect = stage.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;

      stage.style.setProperty("--mx", `${(px * 100).toFixed(2)}%`);
      stage.style.setProperty("--my", `${(py * 100).toFixed(2)}%`);

      const rx = (0.5 - py) * 12;
      const ry = (px - 0.5) * 14;
      const tx = (px - 0.5) * 16;
      const ty = (py - 0.5) * 12;

      if (visorRef.current) {
        visorRef.current.style.setProperty("--vrx", `${rx.toFixed(2)}deg`);
        visorRef.current.style.setProperty("--vry", `${ry.toFixed(2)}deg`);
      }

      if (bgRef.current) {
        bgRef.current.style.setProperty("--bg-tx", `${(-tx * 0.6).toFixed(2)}px`);
        bgRef.current.style.setProperty("--bg-ty", `${(-ty * 0.6).toFixed(2)}px`);
      }
    };

    stage.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      stage.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return (
    <section
      id="inicio"
      className={styles.heroBroadcast}
      aria-labelledby="hero-title"
    >
      <div ref={stageRef} className={styles.stageBroadcast}>
        <div
          ref={bgRef}
          className={styles.stadiumBackdrop}
          style={{
            backgroundImage: `url(${assetPath(activeMoment.image)})`,
            backgroundPosition: "center center",
          }}
          role="img"
          aria-label={activeMoment.title}
        />
        <div className={styles.stadiumOverlay} aria-hidden="true" />

        <Hero3DScene
          progressRef={progressRef}
          pulseTriggerRef={pulseTriggerRef}
        />

        <div className={styles.cursorGlow} aria-hidden="true" />

        <header className={styles.hudTopClean}>
          <a
            className={styles.brand}
            href="#inicio"
            aria-label="Esto es fútbol, inicio"
          >
            <BrandLogo size={32} className={styles.brandSvg} />
            <span className={styles.brandText}>Esto es fútbol</span>
          </a>

          <button
            type="button"
            className={styles.soundToggle}
            onClick={toggleSound}
            onMouseEnter={playHover}
            aria-pressed={soundOn}
          >
            SONIDO: {soundOn ? "ON" : "OFF"}
          </button>
        </header>

        <div className={styles.splitGrid}>
          {/* Left 60%: Monumental Left-Aligned Typography & CTAs */}
          <div className={styles.leftCol}>
            <button
              type="button"
              className={styles.emblemInline}
              onClick={handleKickoffPulse}
              onMouseEnter={playHover}
              aria-label="Activar pulso de saque inicial"
              title="Pulso de Saque Inicial"
            >
              <BrandLogo size={42} />
              <span className={styles.emblemTag}>TRANSMISIÓN OFICIAL · 90&apos;</span>
            </button>

            <h1 id="hero-title" className={styles.titleAsym} aria-label="Esto es fútbol">
              <span className={styles.titleAsymSolid}>ESTO ES</span>
              <span className={styles.titleAsymNeon}>FÚTBOL</span>
            </h1>

            <p className={styles.chronicle}>
              Cuando se encienden los reflectores y el túnel vibra, no hay
              espacio para la duda. Vive la táctica, las figuras del mundo y la
              presión del punto penal en tiempo real.
            </p>

            <div className={styles.ctaRow}>
              <button
                type="button"
                className={styles.ctaPrimary}
                onClick={() => scrollToSection("penaltis")}
                onMouseEnter={playHover}
              >
                Jugar Penaltis Ahora
              </button>
              <button
                type="button"
                className={styles.ctaSecondary}
                onClick={() => scrollToSection("talento-cafetero")}
                onMouseEnter={playHover}
              >
                Explorar Figuras
              </button>
            </div>
          </div>

          {/* Right 40%: Interactive 3D Matchday Visor */}
          <div className={styles.rightCol}>
            <div
              ref={visorRef}
              className={styles.visorCard}
              onClick={handleNextMoment}
              onMouseEnter={playHover}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleNextMoment();
                }
              }}
              aria-label="Cambiar momento del visor"
            >
              <div
                className={styles.visorImage}
                style={{ backgroundImage: `url(${assetPath(activeMoment.image)})` }}
              />
              <div className={styles.visorShade} aria-hidden="true" />
              <div className={styles.visorContent}>
                <span className={styles.visorTag}>{activeMoment.tag}</span>
                <h2 className={styles.visorTitle}>{activeMoment.title}</h2>
                <p className={styles.visorSub}>{activeMoment.subtitle}</p>
                <div className={styles.visorFooter}>
                  <span className={styles.visorStat}>{activeMoment.stat}</span>
                  <span className={styles.visorHint}>Clic para rotar ↻</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Matchday Ticker */}
        <div className={styles.matchTicker} aria-hidden="true">
          <div className={styles.matchTickerTrack}>
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
              <span key={i} className={styles.matchTickerItem}>
                ◆ {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
