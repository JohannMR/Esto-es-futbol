import { manifestoStats } from "@/data/site";
import styles from "./Manifesto.module.css";

export default function Manifesto() {
  return (
    <section
      id="experiencia"
      className={styles.section}
      aria-labelledby="manifesto-title"
    >
      <span className={styles.watermark} aria-hidden="true">
        01
      </span>

      <div className={`container ${styles.inner}`}>
        <header className={styles.head}>
          <p className={styles.label}>
            <span className={styles.labelDot} aria-hidden="true" />
            01 — La señal
          </p>
          <h2
            id="manifesto-title"
            className={styles.title}
            aria-label="No miras el partido. Entras en él."
          >
            No miras el partido.
            <span className={styles.titleAccent}>Entras en él.</span>
          </h2>
        </header>

        <div className={styles.body}>
          <div className={styles.copy}>
            <p className={styles.lead}>
              El fútbol siempre fue más que un juego: es el idioma que
              entienden todos los pueblos, la pausa antes del grito y el grito
              que atraviesa generaciones.
            </p>
            <p>
              Ahora la cancha se expande. La luz del estadio se convierte en
              dato, el dato en emoción y la emoción en una experiencia que se
              juega con todo el cuerpo. Bienvenido a la próxima dimensión del
              deporte rey.
            </p>

            <a className={styles.link} href="#juego">
              Explorar el campo
              <span className={styles.linkArrow} aria-hidden="true">
                ↓
              </span>
            </a>
          </div>

          <ul className={styles.stats}>
            {manifestoStats.map((stat) => (
              <li className={styles.stat} key={stat.label}>
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statLabel}>{stat.label}</span>
                <span className={styles.statDetail}>{stat.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
