"use client";

import { useStadiumAudio } from "@/components/providers/AudioContextProvider";
import styles from "./Season2026.module.css";

const MILESTONES_2026 = [
  {
    id: "mundial-2026",
    tag: "COPA MUNDIAL DE LA FIFA 2026 · CANADÁ, MÉXICO Y EE. UU.",
    title: "España Campeona del Mundo",
    champion: "Campeón: España (2.ª estrella)",
    summary:
      "La Roja derrotó a Argentina en la final para conquistar su segunda Copa del Mundo bajo la dirección de Luis de la Fuente.",
    highlights: [
      "Premios destacados: Rodri, Pau Cubarsí, Unai Simón y Kylian Mbappé",
    ],
  },
  {
    id: "balon-oro-2026",
    tag: "GALA DEL BALÓN DE ORO 2026 · 26 DE OCTUBRE · LONDRES",
    title: "Harry Kane & Alexia Putellas",
    champion: "Balón de Oro: Harry Kane (1.055 pts · 73 goles)",
    summary:
      "Harry Kane (Bayern Múnich) superó en el podio a Kylian Mbappé (2.º) y Lamine Yamal (3.º). En la rama femenina, Alexia Putellas (FC Barcelona) alzó su 3.er galardón.",
    highlights: [
      "Kopa: Lamine Yamal (3.º) · Yashin: Unai Simón · Johan Cruyff: Luis de la Fuente",
    ],
  },
  {
    id: "champions-2026",
    tag: "UEFA CHAMPIONS LEAGUE 2025-26 · 30 DE MAYO · BUDAPEST",
    title: "Paris Saint-Germain Bicampeón",
    champion: "PSG 1-1 Arsenal (4-3 en penaltis)",
    summary:
      "En el Puskás Aréna de Budapest, el Paris Saint-Germain se impuso en la tanda de penaltis ante el Arsenal para conquistar su segundo título consecutivo.",
    highlights: ["Segundo título europeo consecutivo para el club parisino"],
  },
  {
    id: "libertadores-2026",
    tag: "CONMEBOL LIBERTADORES 2026 · 28 DE NOVIEMBRE · MONTEVIDEO",
    title: "Palmeiras Tetracampeón",
    champion: "Palmeiras 1-0 Estudiantes de La Plata",
    summary:
      "En el Estadio Centenario, Palmeiras venció por la mínima a Estudiantes de La Plata con gol de Ramón Sosa y levantó su 4.ª Copa Libertadores.",
    highlights: ["4.ª Copa Libertadores en la historia del Verdão"],
  },
];

export default function Season2026() {
  const { playHover } = useStadiumAudio();

  return (
    <section
      id="temporada-2026"
      className={styles.section}
      aria-labelledby="season-2026-title"
    >
      <div className={styles.container}>
        <header className={styles.header}>
          <p className={styles.kicker}>05 / HITOS REALES DEL FÚTBOL MUNDIAL</p>
          <h2 id="season-2026-title" className={styles.title}>
            Temporada 2026 — La Historia Reciente
          </h2>
          <p className={styles.lead}>
            Los momentos oficiales que marcaron el año 2026 en selecciones y
            clubes alrededor del planeta.
          </p>
        </header>

        <div className={styles.grid}>
          {MILESTONES_2026.map((item) => (
            <article
              key={item.id}
              className={styles.card}
              onMouseEnter={playHover}
            >
              <span className={styles.tag}>{item.tag}</span>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.champion}>{item.champion}</p>
              <p className={styles.summary}>{item.summary}</p>
              <ul className={styles.highlights}>
                {item.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
