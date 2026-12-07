"use client";

import { useStadiumAudio } from "@/components/providers/AudioContextProvider";
import { assetPath } from "@/data/appConfig";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import {
  goalkeepersCatalog,
  type GoalkeeperCategory,
} from "@/data/goalkeepersCatalog";
import styles from "./PlayersShowcase.module.css";

type FilterValue = "all" | GoalkeeperCategory;

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "Todos (6)" },
  { value: "europa", label: "Europa" },
  { value: "latam", label: "LATAM / Colombia" },
];

export default function GoalkeepersShowcase() {
  const [filter, setFilter] = useState<FilterValue>("all");
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const { playHover, playFlip } = useStadiumAudio();
  const gridRef = useRef<HTMLDivElement>(null);

  const visibleKeepers =
    filter === "all"
      ? goalkeepersCatalog
      : goalkeepersCatalog.filter((k) => k.category === filter);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const cards = grid.querySelectorAll(`.${styles.cardWrap}`);
    gsap.fromTo(
      cards,
      { autoAlpha: 0, y: 24, scale: 0.96 },
      {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 0.45,
        stagger: 0.05,
        ease: "power3.out",
        clearProps: "transform",
      }
    );
  }, [filter]);

  const toggleFlip = (id: string) => {
    playFlip();
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 14;
    const ry = (px - 0.5) * 14;
    el.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
    el.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
    el.style.setProperty("--hx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--hy", `${(py * 100).toFixed(1)}%`);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <section
      id="porteros"
      className={styles.section}
      aria-labelledby="porteros-title"
    >
      <div className={styles.inner}>
        <header className={styles.header}>
          <div>
            <p className={styles.kicker}>Guante de Oro · Élite Bajo los Tres Palos</p>
            <h2 id="porteros-title" className={styles.title}>
              Guardianes del Arco — Mejores Porteros
            </h2>
          </div>

          <div className={styles.filters} role="tablist" aria-label="Filtrar porteros">
            {FILTERS.map((item) => (
              <button
                key={item.value}
                type="button"
                role="tab"
                aria-selected={filter === item.value}
                className={`${styles.filterBtn} ${
                  filter === item.value ? styles.filterBtnActive : ""
                }`}
                onMouseEnter={playHover}
                onClick={() => {
                  playHover();
                  setFilter(item.value);
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </header>

        <div ref={gridRef} className={styles.grid}>
          {visibleKeepers.map((keeper) => {
            const isFlipped = Boolean(flippedIds[keeper.id]);
            const ovr = Math.round(
              (keeper.stats.reflejos +
                keeper.stats.estirada +
                keeper.stats.pies +
                keeper.stats.saque +
                keeper.stats.manoAMano) /
                5
            );
            return (
              <article
                key={keeper.id}
                className={styles.cardWrap}
                data-flipped={isFlipped ? "true" : "false"}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                onMouseEnter={playHover}
                onClick={() => toggleFlip(keeper.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleFlip(keeper.id);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-pressed={isFlipped}
                aria-label={`${keeper.name}. Clic para girar y ver ficha de arquero`}
              >
                <div className={styles.tiltShell}>
                  <div className={styles.cardInner}>
                    {/* Cara frontal */}
                    <div className={`${styles.face} ${styles.faceFront}`}>
                      <img
                        src={assetPath(keeper.image)}
                        alt={keeper.name}
                        className={styles.photo}
                        loading="lazy"
                      />
                      <span className={styles.scrim} aria-hidden="true" />
                      <span className={styles.holoGlow} aria-hidden="true" />
                      <span className={styles.shimmer} aria-hidden="true" />

                      <div className={styles.topHud}>
                        <div className={styles.ovrBadge}>
                          <span className={styles.ovrNum}>{ovr}</span>
                          <span className={styles.ovrLabel}>OVR</span>
                        </div>
                        <span className={styles.numberBadge}>{keeper.number}</span>
                      </div>

                      <div className={styles.frontContent}>
                        <span className={styles.posPill}>
                          Portero · {keeper.country}
                        </span>
                        <h3 className={styles.playerName}>{keeper.name}</h3>
                        <p className={styles.clubRow}>{keeper.club}</p>
                        <span className={styles.flipHint}>
                          ↻ Girar ficha de arquero
                        </span>
                      </div>
                    </div>

                    {/* Cara trasera */}
                    <div className={`${styles.face} ${styles.faceBack}`}>
                      <div>
                        <div className={styles.backHeader}>
                          <div>
                            <h3 className={styles.backTitle}>{keeper.name}</h3>
                            <p className={styles.backSub}>
                              {keeper.club} · #{keeper.number} · OVR {ovr}
                            </p>
                          </div>
                        </div>

                        <p className={styles.bio}>{keeper.bio}</p>

                        <div className={styles.specs}>
                          <div>
                            <span className={styles.specLabel}>Mano</span>
                            <span className={styles.specVal}>{keeper.hand}</span>
                          </div>
                          <div>
                            <span className={styles.specLabel}>Altura</span>
                            <span className={styles.specVal}>{keeper.height}</span>
                          </div>
                          <div>
                            <span className={styles.specLabel}>Edad</span>
                            <span className={styles.specVal}>{keeper.age} años</span>
                          </div>
                        </div>

                        <div className={styles.statsList}>
                          {(
                            [
                              ["Reflejos", keeper.stats.reflejos],
                              ["Estirada", keeper.stats.estirada],
                              ["Pies", keeper.stats.pies],
                              ["Saque", keeper.stats.saque],
                              ["Mano a Mano", keeper.stats.manoAMano],
                            ] as const
                          ).map(([label, val]) => (
                            <div key={label} className={styles.statItem}>
                              <span className={styles.statName}>{label}</span>
                              <div className={styles.statTrack}>
                                <div
                                  className={styles.statFill}
                                  style={{ width: isFlipped ? `${val}%` : "0%" }}
                                />
                              </div>
                              <span className={styles.statNum}>{val}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className={styles.backFooter}>
                        <span className={styles.titlesText}>{keeper.titles}</span>
                        <button
                          type="button"
                          className={styles.flipBackBtn}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFlip(keeper.id);
                          }}
                        >
                          Volver
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
