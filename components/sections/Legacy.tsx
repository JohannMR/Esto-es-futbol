import { eras } from "@/data/site";
import styles from "./Legacy.module.css";

export default function Legacy() {
  return (
    <section
      id="legado"
      className={styles.section}
      aria-labelledby="legacy-title"
    >
      <div className={`container ${styles.inner}`}>
        <header className={styles.head}>
          <p className={styles.label}>
            <span className={styles.labelDot} aria-hidden="true" />
            03 — El legado
          </p>
          <h2
            id="legacy-title"
            className={styles.title}
            aria-label="Del potrero al pixel"
          >
            Del potrero
            <span className={styles.titleAccent}>al pixel</span>
          </h2>
          <p className={styles.intro}>
            Cada época cambió la forma de mirar el fútbol. Esta es la línea de
            tiempo de una pasión que nunca dejó de evolucionar.
          </p>
        </header>

        <ol className={styles.timeline}>
          {eras.map((era) => (
            <li className={styles.item} key={era.year}>
              <div className={styles.marker} aria-hidden="true">
                <span className={styles.markerCore} />
              </div>
              <p className={styles.year}>{era.year}</p>
              <div className={styles.text}>
                <h3 className={styles.itemTitle}>{era.title}</h3>
                <p className={styles.itemText}>{era.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
