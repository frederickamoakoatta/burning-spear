"use client";

import { useEffect, useState } from "react";
import { Fragment } from "react";
import styles from "./HomepageSections.module.scss";

const eventDay = Date.parse("2027-03-07T00:00:00+00:00");
const units = [
  { label: "Days", duration: 86_400_000 },
  { label: "Hours", duration: 3_600_000 },
  { label: "Minutes", duration: 60_000 },
  { label: "Seconds", duration: 1_000 },
];

export default function EventCountdown() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const update = () => setNow(Date.now());
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  let remaining = now === null ? null : Math.max(0, eventDay - now);

  return (
    <section className={styles.countdownSection} aria-labelledby="countdown-title" data-scroll-reveal data-scroll-parallax>
      <div className={styles.countdownContent}>
        <p className={styles.countdownKicker}>Ghana at 70 · Homecoming Concert</p>
        <h2 className={styles.countdownTitle} id="countdown-title">We are coming <em>soon.</em></h2>
        <p className={styles.countdownDescription}>Join us for a landmark night of live reggae, Ghanaian heritage, and homecoming.</p>
        <p className={styles.countdownDate}>Event day · March 7, 2027</p>
      </div>
      <div className={styles.countdown} aria-label="Time remaining until March 7, 2027" aria-live="off">
        {units.map((unit, index) => {
          const value = remaining === null ? null : Math.floor(remaining / unit.duration);
          if (remaining !== null) remaining %= unit.duration;
          return <Fragment key={unit.label}>
            <div className={styles.countdownGroup}>
              <strong className={styles.countdownTile}>{value === null ? "--" : String(value).padStart(2, "0")}</strong>
              <span className={styles.countdownUnit}>{unit.label}</span>
            </div>
            {index < units.length - 1 && <span className={styles.countdownSeparator} aria-hidden="true">:</span>}
          </Fragment>;
        })}
      </div>
    </section>
  );
}
