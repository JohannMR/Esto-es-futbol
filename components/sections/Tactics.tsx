import { tactics } from "@/data/site";
import styles from "./Tactics.module.css";

export default function Tactics() {
  return (
    <section
      id="juego"
      className={styles.section}
      aria-labelledby="tactics-title"
    >
      <div className={`container ${styles.inner}`}>
        <header className={styles.head}>
          <div className={styles.headText}>
            <p className={styles.label}>
              <span className={styles.labelDot} aria-hidden="true" />
              02 — El juego
            </p>
            <h2
              id="tactics-title"
              className={styles.title}
              aria-label="El nuevo campo de juego"
            >
              El nuevo
              <span className={styles.titleAccent}>campo de juego</span>
            </h2>
            <p className={styles.intro}>
              La táctica ya no vive solo en la pizarra. Vive en los datos, en
              la luz del estadio y en cada decisión que ocurre en milésimas de
              segundo.
            </p>
          </div>

          <svg
            className={styles.diagram}
            viewBox="0 0 320 220"
            fill="none"
            aria-hidden="true"
          >
            <rect
              x="10"
              y="10"
              width="300"
              height="200"
              rx="6"
              stroke="currentColor"
              strokeOpacity="0.35"
            />
            <line
              x1="160"
              y1="10"
              x2="160"
              y2="210"
              stroke="currentColor"
              strokeOpacity="0.28"
            />
            <circle
              cx="160"
              cy="110"
              r="34"
              stroke="currentColor"
              strokeOpacity="0.3"
            />
            <rect
              x="10"
              y="62"
              width="34"
              height="96"
              stroke="currentColor"
              strokeOpacity="0.3"
            />
            <rect
              x="276"
              y="62"
              width="34"
              height="96"
              stroke="currentColor"
              strokeOpacity="0.3"
            />
            <path
              className={styles.route}
              d="M56 178 L108 128 L158 152 L214 82 L270 112"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="5 7"
            />
            <circle cx="56" cy="178" r="3.5" fill="currentColor" />
            <circle
              cx="108"
              cy="128"
              r="3.5"
              fill="currentColor"
              fillOpacity="0.8"
            />
            <circle
              cx="158"
              cy="152"
              r="3.5"
              fill="currentColor"
              fillOpacity="0.8"
            />
            <circle
              cx="214"
              cy="82"
              r="3.5"
              fill="currentColor"
              fillOpacity="0.8"
            />
            <circle cx="270" cy="112" r="6" stroke="currentColor" />
            <circle cx="270" cy="112" r="2" fill="currentColor" />
          </svg>
        </header>

        <div className={styles.grid}>
          {tactics.map((tactic) => (
            <article className={styles.card} key={tactic.index}>
              <div className={styles.cardTop}>
                <span className={styles.index}>{tactic.index}</span>
                <span className={styles.status}>
                  <span className={styles.statusDot} aria-hidden="true" />
                  Activo
                </span>
              </div>
              <h3 className={styles.cardTitle}>{tactic.title}</h3>
              <p className={styles.cardText}>{tactic.description}</p>
              <div className={styles.metric}>
                <span className={styles.metricLabel}>{tactic.metricLabel}</span>
                <strong className={styles.metricValue}>
                  {tactic.metricValue}
                </strong>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
