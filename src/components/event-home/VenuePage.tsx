import Link from "next/link";
import EventHeader from "./EventHeader";
import EventFooter from "./EventFooter";
import HomepageScrollEffects from "./HomepageScrollEffects";
import styles from "./VenuePage.module.scss";
import homepageStyles from "./EventHomepage.module.scss";

const details = [
  { label: "Venue", value: "La Palm Royal Beach Hotel", note: "Accra, Ghana" },
  { label: "Date", value: "Sunday, 7 March 2027", note: "Ghana @ 70 Homecoming Concert" },
  { label: "Featuring", value: "Burning Spear", note: "An open-air celebration" },
];

// An entry without `src` is shown as a placeholder.
const venuePhotos: { src?: string; alt: string }[] = [
  { src: "/features/lapalm-002.jpg", alt: "Aerial view of La Palm Royal Beach Hotel beside the Atlantic Ocean" },
  { src: "/features/lapalm-001.jpg", alt: "Lit walkway between guest rooms at La Palm Royal Beach Hotel at dusk" },
  { src: "/features/premium-beachfront.jpg", alt: "Palm-lined path through the grounds of La Palm Royal Beach Hotel" },
];

export default function VenuePage() {
  return (
    <main className={`${homepageStyles.page} ${styles.page}`}>
      <EventHeader />
      <section className={styles.hero} aria-labelledby="venue-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}><span />Venue &amp; Travel</p>
          <h1 id="venue-title">La Palm Royal Beach Hotel, <em>Accra</em></h1>
          <p className={styles.lead}>Set along the picturesque shores of the Atlantic Ocean, La Palm Royal Beach Hotel provides an exceptional backdrop for the Ghana @ 70 Homecoming Concert featuring Burning Spear on Sunday, 7 March 2027.</p>
        </div>
      </section>

      <dl className={styles.details} aria-label="Event details">
        {details.map((detail, index) => (
          <div className={styles.detail} key={detail.label} data-scroll-reveal data-reveal-delay={String(index * 100)}>
            <dt>{detail.label}</dt>
            <dd><strong>{detail.value}</strong>{detail.note}</dd>
          </div>
        ))}
      </dl>

      <section className={styles.intro} aria-label="About the venue">
        <p className={styles.introLead} data-scroll-reveal>Where <em>tropical elegance</em> meets <em>Ghanaian hospitality</em>, this iconic beachfront destination offers the perfect setting for an unforgettable evening of legendary reggae music, cultural pride, and Pan-African unity.</p>
        <div className={styles.introAside} data-scroll-reveal data-reveal-delay="150">
          <div className={styles.flagRule} aria-hidden="true"><i /><i /><i /></div>
          <p>Against the backdrop of the Atlantic, experience a prestigious open-air celebration that reconnects Africa with its global diaspora through music, heritage, and the spirit of freedom.</p>
        </div>
      </section>

      <section className={styles.gallery} aria-labelledby="gallery-title">
        <div data-scroll-reveal>
          <p className={styles.eyebrow}><span />Gallery</p>
          <h2 id="gallery-title">A look at <em>the venue.</em></h2>
        </div>
        <div className={styles.galleryGrid}>
          {venuePhotos.map((photo, index) => photo.src ? (
            <div className={styles.photo} key={photo.alt} role="img" aria-label={photo.alt} style={{ backgroundImage: `url("${photo.src}")` }} data-scroll-reveal data-reveal-delay={String((index % 3) * 100)} />
          ) : (
            <div className={`${styles.photo} ${styles.placeholder}`} key={photo.alt} data-scroll-reveal data-reveal-delay={String((index % 3) * 100)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="8.5" cy="9.5" r="1.8" /><path d="m3 17 5.5-5 4 3.5 3-2.5 5.5 4.5" /></svg>
              <span>Venue photo 0{index + 1}</span>
              <small>Coming soon</small>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.closing} aria-labelledby="closing-title">
        <div data-scroll-reveal>
          <h2 id="closing-title">70 Years of <em>FREEDOM.</em> One <em>LEGENDARY</em> voice.</h2>
          <Link className={styles.cta} href="/experience">Explore the experience <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <EventFooter homeHref="/" />
      <HomepageScrollEffects />
    </main>
  );
}
