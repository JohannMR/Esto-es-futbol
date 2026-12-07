"use client";

import { heroPortals } from "@/data/heroPortals";
import { assetPath } from "@/data/appConfig";
import { useStadiumAudio } from "@/components/providers/AudioContextProvider";
import styles from "./TalentoCafetero.module.css";

const cafeteraPortal = heroPortals[2];

export default function TalentoCafetero() {
  const players = cafeteraPortal.players ?? [];
  const { playHover, playFlip } = useStadiumAudio();

  return (
    <section
      id="talento-cafetero"
      className={styles.section}
      aria-labelledby="cafetero-title"
    >
      <div className={styles.blueContainer}>
        <header className={styles.header}>
          <p className={styles.kicker}>
            <span>03 / MAGIA SUDAMERICANA</span>
          </p>
          <h2 id="cafetero-title" className={styles.title}>
            {cafeteraPortal.title.join(" ")}
          </h2>
          <p className={styles.description}>{cafeteraPortal.description}</p>
        </header>

        <ul className={styles.grid}>
          {players.map((player) => (
            <li
              key={player.id}
              className={styles.card}
              onMouseEnter={playHover}
              onClick={playFlip}
            >
              <div className={styles.photoBox}>
                <img
                  src={assetPath(player.image ?? "")}
                  alt={player.imageAlt}
                  className={styles.photo}
                  loading="lazy"
                />
                <div className={styles.photoShade} aria-hidden="true" />
                <span className={styles.number}>{player.number}</span>
              </div>
              <div className={styles.info}>
                <h3 className={styles.name}>{player.name}</h3>
                <p className={styles.meta}>
                  {player.club} · {player.role}
                </p>
                <p className={styles.highlight}>
                  {player.statLabel}: {player.statValue}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
