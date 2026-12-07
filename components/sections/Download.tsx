import { imageCredits } from "@/data/heroPortals";
import { footerLinks } from "@/data/site";
import BrandLogo from "@/components/ui/BrandLogo";
import { QRCodeSVG } from "qrcode.react";
import { APK_DOWNLOAD_URL } from "@/data/appConfig";
import styles from "./Download.module.css";

export default function Download() {
  return (
    <section
      id="descarga"
      className={styles.section}
      aria-labelledby="download-title"
    >
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.pitch} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        <p className={styles.label}>
          <span className={styles.labelDot} aria-hidden="true" />
          04 — La cancha te espera
        </p>

        <h2
          id="download-title"
          className={styles.title}
          aria-label="La pasión ya está en juego."
        >
          La pasión
          <span className={styles.titleAccent}>ya está en juego.</span>
        </h2>

        <p className={styles.lead}>
          Lleva el estadio en tu bolsillo. Una experiencia pensada para sentirse
          en cualquier pantalla: misma pasión, misma intensidad, mismo grito.
        </p>

        <div className={styles.qrBlock}>
          <div className={styles.qrFrame}>
            <QRCodeSVG
              value={APK_DOWNLOAD_URL}
              size={180}
              bgColor="#FFFFFF"
              fgColor="#050811"
              level="M"
              includeMargin={true}
            />
          </div>
          <p className={styles.qrText}>
            Escanea el código QR con la cámara de tu celular para instalar la APK
          </p>
          <span className={styles.qrUrl}>{APK_DOWNLOAD_URL}</span>
        </div>

        <footer className={styles.footer}>
          <div className={styles.footerBrand}>
            <BrandLogo size={28} />
            <span>Esto es fútbol</span>
          </div>

          <nav aria-label="Navegación del sitio">
            <ul className={styles.footerLinks}>
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a className={styles.footerLink} href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <p className={styles.copy}>
            © 2026 Esto es fútbol. Pasión, estadio y juego puro.
          </p>
        </footer>

        <details className={styles.credits}>
          <summary className={styles.creditsSummary}>
            Créditos de imagen
          </summary>
          <p className={styles.creditsLead}>
            Fotografías de jugadores y estadios almacenadas localmente para
            experiencia offline y exportación estática.
          </p>
          <ul className={styles.creditsList}>
            {imageCredits.map((credit) => (
              <li key={credit.id}>
                <a
                  className={styles.creditLink}
                  href={credit.source}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {credit.title}
                </a>
                <span>
                  {" "}
                  · {credit.author} · {credit.license}
                </span>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
}
