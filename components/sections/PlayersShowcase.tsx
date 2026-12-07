"use client";

import { useStadiumAudio } from "@/components/providers/AudioContextProvider";
import { assetPath } from "@/data/appConfig";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { playersCatalog, type PlayerCategory } from "@/data/playersCatalog";
import styles from "./PlayersShowcase.module.css";

type FilterValue = "all" | PlayerCategory;

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "Todos (15)" },
  { value: "europa", label: "Élite Europea" },
  { value: "colombia", label: "Talento Colombiano" },
  { value: "leyendas", label: "Leyendas" },
];

export default function PlayersShowcase() {
  const [filter, setFilter] = useState<FilterValue>("all");
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const { playHover, playFlip } = useStadiumAudio();
  const gridRef = useRef<HTMLDivElement>(null);

  const visiblePlayers =
    filter === "all"
      ? playersCatalog
      : playersCatalog.filter((p) => p.category === filter);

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
        stagger: 0.04,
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
    <section id="jugadores" className={styles.section} aria-labelledby="jugadores-title">
      <div className={styles.inner}>
        <header className={styles.header}>
          <div>
            <p className={styles.kicker}>Holo-Cards 3D · Transmisión Élite</p>
            <h2 id="jugadores-title" className={styles.title}>
              Mejores Jugadores Actuales
            </h2>
          </div>

          <div className={styles.filters} role="tablist" aria-label="Filtrar jugadores">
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
          {visiblePlayers.map((player) => {
            const isFlipped = Boolean(flippedIds[player.id]);
            const ovr = Math.round(
              (player.stats.velocidad +
                player.stats.regate +
                player.stats.vision +
                player.stats.pase +
                player.stats.definicion) /
                5
            );
            return (
              <article
                key={player.id}
                className={styles.cardWrap}
                data-flipped={isFlipped ? "true" : "false"}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                onMouseEnter={playHover}
                onClick={() => toggleFlip(player.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleFlip(player.id);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-pressed={isFlipped}
                aria-label={`${player.name}. Clic para girar y ver ficha técnica`}
              >
                <div className={styles.tiltShell}>
                  <div className={styles.cardInner}>
                    {/* Cara frontal */}
                    <div className={`${styles.face} ${styles.faceFront}`}>
                      {player.image ? (
                        <img
                          src={assetPath(player.image)}
                          alt={player.name}
                          className={styles.photo}
                          loading="lazy"
                        />
                      ) : (
                        <div className={styles.monogramBg} aria-hidden="true">
                          <span className={styles.monogramText}>{player.initials}</span>
                        </div>
                      )}
                      <span className={styles.scrim} aria-hidden="true" />
                      <span className={styles.holoGlow} aria-hidden="true" />
                      <span className={styles.shimmer} aria-hidden="true" />

                      <div className={styles.topHud}>
                        <div className={styles.ovrBadge}>
                          <span className={styles.ovrNum}>{ovr}</span>
                          <span className={styles.ovrLabel}>OVR</span>
                        </div>
                        <span className={styles.numberBadge}>{player.number}</span>
                      </div>

                      <div className={styles.frontContent}>
                        <span className={styles.posPill}>
                          {player.position} · {player.country}
                        </span>
                        <h3 className={styles.playerName}>{player.name}</h3>
                        <p className={styles.clubRow}>{player.club}</p>
                        <span className={styles.flipHint}>↻ Girar ficha técnica</span>
                      </div>
                    </div>

                    {/* Cara trasera */}
                    <div className={`${styles.face} ${styles.faceBack}`}>
                      <div>
                        <div className={styles.backHeader}>
                          <div>
                            <h3 className={styles.backTitle}>{player.name}</h3>
                            <p className={styles.backSub}>
                              {player.club} · #{player.number} · OVR {ovr}
                            </p>
                          </div>
                        </div>

                        <p className={styles.bio}>{player.bio}</p>

                        <div className={styles.specs}>
                          <div>
                            <span className={styles.specLabel}>Pierna</span>
                            <span className={styles.specVal}>{player.foot}</span>
                          </div>
                          <div>
                            <span className={styles.specLabel}>Altura</span>
                            <span className={styles.specVal}>{player.height}</span>
                          </div>
                          <div>
                            <span className={styles.specLabel}>Edad</span>
                            <span className={styles.specVal}>{player.age} años</span>
                          </div>
                        </div>

                        <div className={styles.statsList}>
                          {(
                            [
                              ["Velocidad", player.stats.velocidad],
                              ["Regate", player.stats.regate],
                              ["Visión", player.stats.vision],
                              ["Pase", player.stats.pase],
                              ["Definición", player.stats.definicion],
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
                        <span className={styles.titlesText}>{player.titles}</span>
                        <button
                          type="button"
                          className={styles.flipBackBtn}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFlip(player.id);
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
