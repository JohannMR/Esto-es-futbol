import styles from "./ScrollIndicator.module.css";

export default function ScrollIndicator() {
  return (
    <div className={styles.wrap}>
      <span className={styles.rail} aria-hidden="true" />
      <div className={styles.mouse} aria-hidden="true">
        <span className={styles.wheel} />
      </div>
      <p className={styles.text}>
        Haz scroll o baja con la ruedita del mouse
      </p>
      <div className={styles.chevrons} aria-hidden="true">
        <span />
        <span />
      </div>
    </div>
  );
}
