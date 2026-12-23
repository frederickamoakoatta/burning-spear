import styles from "./HomepageSections.module.scss";

export default function SponsorSection() {
  return (
    <section className={`${styles.sponsorsSection} ${styles.sponsorsComingSection}`} aria-labelledby="sponsors-title" data-scroll-reveal data-scroll-parallax>
      <div className={styles.sectionHeading}>
        <p className={styles.kicker}>Made possible together</p>
        <h2 id="sponsors-title">Sponsors & <em>partners.</em></h2>
        <p>Partnership opportunities and sponsor announcements will be shared soon.</p>
      </div>
      <div className={`${styles.ticketComingSoon} ${styles.sponsorsCard}`} data-scroll-parallax>
        <span className={styles.ticketComingIcon} aria-hidden="true">
          <svg viewBox="0 0 48 48" fill="none"><path d="M6 19a5 5 0 0 0 0 10v7h36v-7a5 5 0 0 1 0-10v-7H6v7Z" /><path d="M18 12v4m0 5v4m0 5v6m12-24v4m0 5v4m0 5v6" /></svg>
        </span>
        <div>
          <p className={styles.ticketComingKicker}>Partner announcements</p>
          <h3>Partnership details coming soon</h3>
          <p>Sponsorship packages and corporate opportunities are being prepared for release.</p>
        </div>
        <span className={styles.ticketComingBadge}><i /> Coming soon</span>
      </div>
    </section>
  );
}
