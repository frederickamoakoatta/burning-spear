import Link from "next/link";
import EventHeader from "./EventHeader";
import EventFooter from "./EventFooter";
import HomepageScrollEffects from "./HomepageScrollEffects";
import styles from "./ExperiencePage.module.scss";
import homepageStyles from "./EventHomepage.module.scss";

const highlights = [
  { title: "Legendary Live Music", body: "The powerful sounds of Burning Spear and authentic roots reggae." },
  { title: "Afrocentric Elegance", body: "A spectacular celebration of African fashion, identity and creativity." },
  { title: "Oceanfront Ambience", body: "An enchanting open-air experience along the Atlantic coastline." },
  { title: "Premium Hospitality", body: "An elegant social setting designed for comfort, relaxation and enjoyment." },
  { title: "Cultural Reconnection", body: "A meaningful homecoming that brings Africa and its global diaspora together." },
  { title: "Social Connections", body: "An opportunity to mingle, network and celebrate with a distinguished audience." },
];

export default function ExperiencePage() {
  return (
    <main className={`${homepageStyles.page} ${styles.page}`}>
      <EventHeader />
      <section className={styles.hero} aria-labelledby="experience-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}><span />The Homecoming Experience</p>
          <h1 id="experience-title">More Than a Concert. <em>A Celebration of Who We Are.</em></h1>
          <p className={styles.lead}>Step into an extraordinary evening of legendary music, cultural pride and Afrocentric elegance at the beautiful La Palm Royal Beach Hotel.</p>
        </div>
      </section>

      <section className={styles.intro} aria-label="About the evening">
        <div className={styles.introMedia} data-scroll-reveal>
          <div className={styles.introImageMain} role="img" aria-label="Burning Spear performing live" />
          <div className={styles.introImageInset} role="img" aria-label="African drummers performing in traditional dress" />
          <div className={styles.introBadge} aria-hidden="true"><strong>70</strong><span>Ghana<br />1957–2027</span></div>
        </div>
        <div className={styles.introCopy} data-scroll-reveal data-reveal-delay="150">
          <p className={styles.eyebrow}><span />La Palm Royal Beach Hotel · Accra</p>
          <p className={styles.introLead}>Against the breathtaking backdrop of the Atlantic Ocean, patrons will experience the timeless music of <em>Burning Spear</em>, the infectious rhythms of roots reggae and the powerful spirit of <em>African unity</em>.</p>
          <div className={styles.flagRule} aria-hidden="true"><i /><i /><i /></div>
          <p className={styles.introBody}>From the moment you arrive, immerse yourself in an atmosphere of sophistication, vibrant African fashion, exceptional hospitality and cultural expression. Connect with fellow music lovers, distinguished guests and members of the global African diaspora as we celebrate Ghana’s remarkable journey of independence.</p>
        </div>
      </section>

      <section className={styles.highlights} aria-labelledby="highlights-title">
        <h2 id="highlights-title" data-scroll-reveal>Expect an <em>unforgettable evening</em> of:</h2>
        <ul className={styles.grid}>
          {highlights.map((highlight, index) => (
            <li className={styles.card} key={highlight.title} data-scroll-reveal data-reveal-delay={String((index % 3) * 100)}>
              <span className={styles.cardIndex} aria-hidden="true">0{index + 1}</span>
              <h3>{highlight.title}</h3>
              <p>{highlight.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.closing} aria-labelledby="closing-title">
        <div className={styles.closingCopy} data-scroll-reveal>
          <p className={styles.closingBody}>This is more than an evening of entertainment. It is a celebration of our freedom, a tribute to our ancestors and a powerful expression of our shared African heritage.</p>
          <p className={styles.callout}>Come for the music. Dress for the occasion. Celebrate your heritage. Be part of history.</p>
          <h2 id="closing-title">70 Years of <em>FREEDOM.</em> One <em>LEGENDARY</em> Voice.</h2>
          <Link className={styles.cta} href="/tickets">View ticket information <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <EventFooter homeHref="/" />
      <HomepageScrollEffects />
    </main>
  );
}
