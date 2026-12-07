import { tickerItems } from "@/data/site";
import styles from "./Ticker.module.css";

export default function Ticker() {
  return (
    <div className={styles.band} aria-hidden="true">
      <div className={styles.track}>
        {[0, 1].map((group) => (
          <div className={styles.group} key={group}>
            {tickerItems.map((item) => (
              <span className={styles.item} key={`${group}-${item}`}>
                <span className={styles.diamond} />
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
