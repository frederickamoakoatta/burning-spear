import EventHeader from "./EventHeader";
import EventFooter from "./EventFooter";
import HomepageScrollEffects from "./HomepageScrollEffects";
import styles from "./PartnersPage.module.scss";
import homepageStyles from "./EventHomepage.module.scss";

const audiences = [
  { label: "Business Leaders", icon: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 12.5h18" /></> },
  { label: "Professionals", icon: <><circle cx="12" cy="8" r="4" /><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0M12 13l-1.3 3.5L12 19l1.3-2.5Z" /></> },
  { label: "Cultural Enthusiasts", icon: <><path d="M10 18V5l10-2v13" /><circle cx="7" cy="18" r="3" /><circle cx="17" cy="16" r="3" /></> },
  { label: "International Visitors", icon: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" /></> },
  { label: "The African Diaspora", icon: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.8a3.5 3.5 0 0 1 0 6.4M18.5 14.3A6.5 6.5 0 0 1 21.5 20" /></> },
];

export default function PartnersPage() {
  return (
    <main className={`${homepageStyles.page} ${styles.page}`}>
      <EventHeader />
      <section className={styles.hero} aria-labelledby="partners-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}><span />Partners</p>
          <h1 id="partners-title">Partner With <em>History</em></h1>
          <p className={styles.lead}>Align your brand with a landmark celebration of Ghana’s 70th Independence anniversary.</p>
        </div>
      </section>

      <section className={styles.opportunity} aria-label="The partnership opportunity">
        <div className={styles.opportunityCopy}>
          <div className={styles.flagRule} aria-hidden="true" data-scroll-reveal><i /><i /><i /></div>
          <p className={styles.statement} data-scroll-reveal>The Ghana @ 70 Homecoming Concert offers corporate organizations a distinctive platform to engage an <em>influential audience</em> of business leaders, professionals, cultural enthusiasts, international visitors, and the African diaspora.</p>
        </div>
        <div className={styles.opportunityImage} role="img" aria-label="The Independence Arch in Accra" data-scroll-reveal data-reveal-delay="150" />
      </section>

      <section className={styles.audience} aria-labelledby="audience-title">
        <div data-scroll-reveal>
          <p className={styles.eyebrow}><span />The Audience</p>
          <h2 id="audience-title">Who your brand <em>will reach.</em></h2>
        </div>
        <ul className={styles.grid}>
          {audiences.map((audience, index) => (
            <li className={styles.card} key={audience.label} data-scroll-reveal data-reveal-delay={String(index * 80)}>
              <span className={styles.icon}><svg viewBox="0 0 24 24" aria-hidden="true">{audience.icon}</svg></span>
              <h3>{audience.label}</h3>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.closing} aria-labelledby="closing-title">
        <div className={styles.closingCopy} data-scroll-reveal>
          <p>Join us in celebrating freedom, heritage, and the enduring spirit of African unity.</p>
          <h2 id="closing-title">Become a Partner. <em>Be Part of History.</em></h2>
        </div>
      </section>

      <EventFooter homeHref="/" />
      <HomepageScrollEffects />
    </main>
  );
}
