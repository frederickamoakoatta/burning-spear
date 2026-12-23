import Link from "next/link";
import EventHeader from "./EventHeader";
import EventFooter from "./EventFooter";
import homepageStyles from "./EventHomepage.module.scss";
import styles from "./ComingSoonPage.module.scss";

type ComingSoonKey = "experience" | "tickets" | "venue" | "partners" | "media";

const comingSoonContent: Record<ComingSoonKey, { eyebrow: string; title: string; accent: string; description: string; details: string[] }> = {
  experience: {
    eyebrow: "One night. A lifetime of memories.",
    title: "The Experience",
    accent: "Feel the homecoming take shape.",
    description: "The concert programme, hospitality, and dress theme are coming together. Get ready for an unforgettable celebration of music, culture, and home.",
    details: ["Concert programme", "Hospitality & VIP", "Dress theme"],
  },
  tickets: {
    eyebrow: "Your place in history",
    title: "Tickets & VIP",
    accent: "The front row is almost ready.",
    description: "We’re putting the finishing touches on ticket categories, VIP hospitality, and reservations. Official details will be announced here soon.",
    details: ["General admission", "VIP experiences", "Group reservations"],
  },
  venue: {
    eyebrow: "Make the journey home",
    title: "Venue & Travel",
    accent: "Accra is getting ready to welcome you.",
    description: "Venue access, accommodation, and visitor information are on the way. We’re gathering everything you need to plan your trip with confidence.",
    details: ["Venue information", "Accommodation", "Travel guidance"],
  },
  partners: {
    eyebrow: "Build something historic",
    title: "Partners",
    accent: "Let’s make this moment matter.",
    description: "Sponsorship and corporate opportunities are being prepared for organisations ready to help bring this celebration to life.",
    details: ["Sponsorship opportunities", "Corporate hospitality", "Event partnerships"],
  },
  media: {
    eyebrow: "The story is unfolding",
    title: "Media",
    accent: "Get ready for the first look.",
    description: "News, interviews, photographs, and approved press materials will be gathered here as the Homecoming story comes to life.",
    details: ["News & announcements", "Interviews & video", "Press materials"],
  },
};

export default function ComingSoonPage({ page }: { page: ComingSoonKey }) {
  const content = comingSoonContent[page];

  return (
    <main className={`${homepageStyles.page} ${styles.page}`}>
      <EventHeader />
      <section className={styles.stage} aria-labelledby="coming-soon-title">
        <div className={styles.ambient} aria-hidden="true" />
        <div className={styles.copy}>
          <p className={styles.eyebrow}><span />{content.eyebrow}</p>
          <p className={styles.status}><span />COMING SOON <i>·</i> GHANA AT 70</p>
          <h1 id="coming-soon-title">{content.title}<em>{content.accent}</em></h1>
          <p className={styles.description}>{content.description}</p>
          <div className={styles.actions}>
            <Link className={styles.primaryAction} href="/">Back To Home <span aria-hidden="true">→</span></Link>
            <Link className={styles.secondaryAction} href="/contact">Contact The Team</Link>
          </div>
        </div>
        <aside className={styles.preview} aria-label={`${content.title} details coming soon`}>
          <div className={styles.orbit} aria-hidden="true"><span /><span /></div>
          <div className={styles.seventy} aria-hidden="true">70</div>
          <div className={styles.previewContent}>
            <span className={styles.previewLabel}>COMING INTO FOCUS</span>
            <strong>{content.title}</strong>
            <ul>{content.details.map((detail, index) => <li key={detail}><span>0{index + 1}</span>{detail}<i aria-hidden="true">✦</i></li>)}</ul>
            <span className={styles.previewFoot}><i /> GHANA @ 70 · HOMECOMING CONCERT</span>
          </div>
        </aside>
        <div className={styles.bottomLine}><span>FREEDOM</span><i /><span>MUSIC</span><i /><span>HOME</span></div>
      </section>
      <EventFooter homeHref="/" />
    </main>
  );
}
