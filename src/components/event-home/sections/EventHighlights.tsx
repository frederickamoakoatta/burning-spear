import styles from "./HomepageSections.module.scss";
import Link from "next/link";

const highlights = [
  { number: "01", title: "Ghana at 70", detail: "A national celebration", icon: "star", image: "/features/countdown-bg.jpg", position: "18% center", href: "/homecoming" },
  { number: "02", title: "African & Caribbean unity", detail: "A shared cultural connection", icon: "people", image: "/features/african-caribbean-unity.jpg", position: "center", href: "/homecoming" },
  { number: "03", title: "Live reggae legend", detail: "Burning Spear", icon: "trophy", image: "/slider/slider-01.jpg", position: "72% center", href: "/legend" },
  { number: "04", title: "Premium beachfront", detail: "A coastal concert experience", icon: "palm", image: "/features/premium-beachfront.jpg", position: "center center", href: "/venue-travel" },
  { number: "05", title: "Culture · Music · Heritage", detail: "A homecoming for all", icon: "music", image: "/features/culture-music-heritage.jpg", position: "center", href: "/experience" },
] as const;

function HighlightIcon({ name }: { name: (typeof highlights)[number]["icon"] }) {
  const iconPaths = {
    star: <path d="m12 2.8 2.8 5.7 6.3.9-4.6 4.5 1.1 6.3-5.6-3-5.6 3 1.1-6.3-4.6-4.5 6.3-.9L12 2.8Z" />,
    people: <><circle cx="12" cy="7" r="3.2" /><circle cx="4.5" cy="9" r="2.2" /><circle cx="19.5" cy="9" r="2.2" /><path d="M5.5 19.2v-1.1a6.5 6.5 0 0 1 13 0v1.1M1.5 18v-.6a4 4 0 0 1 4-4M22.5 18v-.6a4 4 0 0 0-4-4" /></>,
    trophy: <><path d="M8 3h8v4.5a4 4 0 0 1-8 0V3ZM8 5H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4M12 11.5V17m-4 4h8m-7-4h6l1 4H8l1-4Z" /></>,
    palm: <><path d="M12 21V9m0 0c-1-4-4-5-7-5 1 3 3 5 7 5Zm0 0c.4-4 3-6 7-6-.6 3.5-3 5.7-7 6Zm0 0c2-3.5 5.2-3.7 8-2-1.2 3-4 4.1-8 2Zm0 0c-2.1-3.3-5.2-3.7-8-2 1 3 3.8 4.1 8 2Zm0 0c-.5-4-2.4-6.4-5.5-7.4" /><path d="M4 21h16m-14-3h12" /></>,
    music: <><path d="M14 18V5l7-1v13" /><ellipse cx="10" cy="18.5" rx="4" ry="2.5" /><ellipse cx="17" cy="16.5" rx="4" ry="2.5" /><path d="M14 8 21 7" /></>,
  };

  return <svg className={styles.highlightIcon} viewBox="0 0 24 24" aria-hidden="true">{iconPaths[name]}</svg>;
}

export default function EventHighlights() {
  return (
    <section className={styles.highlightsSection} aria-labelledby="highlights-title" data-scroll-reveal>
      <div className={styles.sectionHeading}>
        <p className={styles.kicker}>More than a concert</p>
        <h2 id="highlights-title">What makes this<br /><em>homecoming.</em></h2>
        <p>A celebration of our culture, our people, and our Ghanaian pride.</p>
      </div>
      <div className={styles.highlightsGrid}>
        {highlights.map((highlight) => <article
          className={styles.highlightCard}
          key={highlight.number}
          style={{ backgroundImage: `url("${highlight.image}")`, backgroundPositionX: highlight.position.split(" ")[0] }}
          data-scroll-parallax
          tabIndex={0}
        >
          <span className={styles.highlightNumber}>{highlight.number}</span>
          <HighlightIcon name={highlight.icon} />
          <h3>{highlight.title}</h3>
          <p>{highlight.detail}</p>
          <Link className={styles.highlightLink} href={highlight.href}>Learn more <span aria-hidden="true">→</span></Link>
        </article>)}
      </div>
    </section>
  );
}
