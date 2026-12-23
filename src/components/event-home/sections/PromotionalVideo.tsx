'use client';

import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./HomepageSections.module.scss";

export default function PromotionalVideo() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  useEffect(() => {
    if (!isVideoOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsVideoOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isVideoOpen]);

  return (
    <section className={styles.videoSection} aria-labelledby="promo-title" data-scroll-reveal>
      <div className={styles.videoPoster} data-scroll-parallax>
        <Image src="/features/burning-spear-glastonbury.avif" alt="Burning Spear performing at Glastonbury" fill sizes="100vw" />
        <div className={styles.videoShade} />
        <div className={styles.videoContent}>
          <p className={styles.kicker}>Feel the anticipation</p>
          <h2 id="promo-title">A night for the<br /><em>story books.</em></h2>
          <p>Get a first look at the music, the setting, and the people coming together for Ghana at 70.</p>
          <span className={styles.comingSoon}><i aria-hidden="true">▶</i><span className={styles.comingSoonDesktop}>Official promotional video coming soon</span><span className={styles.comingSoonMobile}>Official video coming soon</span></span>
        </div>
        <button className={styles.videoPlay} type="button" aria-label="Play promotional video" onClick={() => setIsVideoOpen(true)}>
          <svg viewBox="0 0 32 32" focusable="false"><path d="M11 7.7c0-1.4 1.5-2.2 2.7-1.4l11.7 7.4a2.7 2.7 0 0 1 0 4.6l-11.7 7.4c-1.2.8-2.7 0-2.7-1.4V7.7Z" /></svg>
        </button>
        <span className={styles.videoLabel}>GHANA @ 70 <i /> HOMECOMING CONCERT</span>
      </div>
      {isVideoOpen && (
        <div className={styles.videoModalBackdrop} onClick={() => setIsVideoOpen(false)}>
          <div className={styles.videoModal} role="dialog" aria-modal="true" aria-label="Promotional video" onClick={(event) => event.stopPropagation()}>
            <button className={styles.videoModalClose} type="button" aria-label="Close video" onClick={() => setIsVideoOpen(false)}>×</button>
            <div className={styles.videoFrame}>
              <iframe src="https://www.youtube-nocookie.com/embed/M7lc1UVf-VE?autoplay=1&rel=0" title="Promotional video sample" allow="autoplay; encrypted-media; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
