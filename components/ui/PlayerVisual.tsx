"use client";

import { useState } from "react";
import type { HeroPlayer } from "@/data/heroPortals";
import { assetPath } from "@/data/appConfig";
import styles from "./PlayerVisual.module.css";

type PlayerVisualProps = {
  player: HeroPlayer;
  priority?: boolean;
  className?: string;
};

export default function PlayerVisual({
  player,
  priority = false,
  className,
}: PlayerVisualProps) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(player.image) && !failed;

  return (
    <div
      className={`${styles.visual} ${styles[player.accent]} ${
        className ?? ""
      }`}
    >
      {showImage ? (
        <img
          className={styles.image}
          src={assetPath(player.image ?? "")}
          alt={player.imageAlt}
          width={720}
          height={960}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className={styles.fallback} role="img" aria-label={player.imageAlt}>
          <span className={styles.fallbackPitch} aria-hidden="true" />
          <span className={styles.fallbackArc} aria-hidden="true" />
          <svg
            className={styles.fallbackFigure}
            viewBox="0 0 220 280"
            aria-hidden="true"
          >
            <circle cx="110" cy="76" r="34" />
            <path d="M44 278c3-58 30-98 66-98s63 40 66 98Z" />
            <path
              className={styles.fallbackStroke}
              d="M84 162c9 21 16 40 26 56 10-16 17-35 26-56"
            />
          </svg>
          <span className={styles.fallbackInitials} aria-hidden="true">
            {player.initials}
          </span>
          <span className={styles.fallbackBadge} aria-hidden="true">
            {player.club} · {player.country}
          </span>
        </div>
      )}

      <span className={styles.scrim} aria-hidden="true" />
      <span className={styles.grain} aria-hidden="true" />
    </div>
  );
}
