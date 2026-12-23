import Image from "next/image";
import styles from "./Preloader.module.scss";

export default function Preloader() {
  return (
    <div className={styles.loader} role="status" aria-label="Loading Ghana at 70 Homecoming Concert">
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.content}>
        <Image className={styles.logo} src="/new/burning-logo.png" alt="" width={1344} height={756} priority />
        <p className={styles.eventName}>Ghana <span>@ 70</span> · Homecoming Concert</p>
        <div className={styles.equalizer} aria-hidden="true">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((bar) => <span key={bar} style={{ animationDelay: `${bar * 90}ms` }} />)}
        </div>
        <p className={styles.loadingText}>The music is warming up</p>
        <div className={styles.progress} aria-hidden="true"><span /></div>
      </div>
      <span className={styles.cornerMark} aria-hidden="true">70</span>
    </div>
  );
}
