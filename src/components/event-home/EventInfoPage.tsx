import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import EventHeader from "./EventHeader";
import EventFooter from "./EventFooter";
import ComingSoonPage from "./ComingSoonPage";
import LegendPage from "./LegendPage";
import HomepageScrollEffects from "./HomepageScrollEffects";
import styles from "./EventInfoPage.module.scss";
import homepageStyles from "./EventHomepage.module.scss";

type PageKey = "homecoming" | "legend" | "experience" | "tickets" | "venue" | "partners" | "media" | "contact";

type ContentSection = {
  title: string;
  body: string;
  points?: string[];
  id?: string;
  image?: string;
};

type PageContent = {
  eyebrow: string;
  title: string;
  titleAccent?: string;
  intro: string;
  sections: ContentSection[];
  actionLabel: string;
  actionHref: string;
  closingLine?: string;
  sources?: { label: string; href: string }[];
};

const pageContent: Record<PageKey, PageContent> = {
  homecoming: {
    eyebrow: "Ghana at 70 · Heritage · Significance",
    title: "More Than A Concert.",
    titleAccent: "A Celebration Of Our Identity.",
    intro: "Ghana at 70 is a moment to honour our heritage and reflect on the significance of this concert: a gathering shaped by freedom, identity, resilience and shared roots.",
    sections: [
      { id: "ghana-at-70", title: "Ghana: 1957–2027", body: "On 6 March 1957, Ghana became a beacon of freedom and hope for Africa. Seventy years later, we come together to celebrate that legacy through the universal language of music.", image: "/slider/slider-02.jpg" },
      { id: "pan-africanism", title: "The Spirit Of Pan-Africanism", body: "The Ghana @ 70 Homecoming Concert is a celebration of independence, African identity, resilience and the enduring connection between Africa and its diaspora.", image: "/features/african-caribbean-unity.jpg" },
      { id: "africa-caribbean", title: "Africa And The Caribbean Connection", body: "Headlined by legendary Jamaican reggae icon Burning Spear, this historic gathering seeks to reconnect our roots, honour our shared heritage and celebrate the spirit of Pan-Africanism.", image: "/slider/slider-01.jpg" },
      { id: "diaspora", title: "Reconnecting With The Diaspora", body: "Through music and shared heritage, the concert brings people together across Ghana, Africa, the Caribbean and the wider diaspora.", image: "/slider/slider-02.jpg" },
      { id: "heritage-justice", title: "Heritage, Freedom And Reparative Justice", body: "The celebration honours the legacy of independence and the continuing pursuit of freedom, recognition and justice across generations.", image: "/features/culture-music-heritage.jpg" },
      { id: "joomajo", title: "About JooMaJo Entertainment", body: "JooMaJo Entertainment owns this website and presents the Ghana @ 70 Homecoming Concert, bringing this celebration of identity, music and shared heritage to life.", image: "/features/joomajo-entertainment.jpg" },
    ],
    closingLine: "From Jamaica to Ghana, the spirit comes home.",
    actionLabel: "Explore The Experience",
    actionHref: "/experience",
  },
  legend: {
    eyebrow: "The artist · The music · The legacy",
    title: "The Legend",
    intro: "Burning Spear's music connects roots reggae with histories of African identity, self-determination, and cultural memory.",
    sections: [
      { title: "Winston Rodney", body: "Born Winston Rodney in Jamaica, Burning Spear developed into one of roots reggae's defining voices. His artist name was inspired by Kenyan freedom fighter Jomo Kenyatta." },
      { title: "Music with a message", body: "Across a long recording career, his work has returned to Pan-African ideas and the teachings of Marcus Garvey, carrying those themes through reggae's rhythm and storytelling." },
      { title: "A lasting contribution", body: "Burning Spear has received two Grammy Awards for Best Reggae Album: for Calling Rastafari and Jah Is Real. His music remains a central part of the concert's story." },
    ],
    actionLabel: "See the concert experience",
    actionHref: "/experience",
    sources: [
      { label: "Burning Spear official biography", href: "https://www.burningspearwebsite.com/bio" },
      { label: "Los Angeles Philharmonic artist biography", href: "https://www.laphil.com/people/burning-spear" },
    ],
  },
  experience: {
    eyebrow: "Programme · Hospitality · Dress theme",
    title: "The Experience",
    intro: "A live concert shaped around music, hospitality, and the feeling of coming home. Programme and guest information will be shared as plans are confirmed.",
    sections: [
      { title: "Concert programme", body: "Performance times, supporting acts, and the full evening schedule will be announced here." },
      { title: "Hospitality", body: "Guest and VIP hospitality details are being prepared alongside the ticket categories." },
      { title: "Dress theme", body: "The event dress theme will be announced with the programme so guests can plan for the celebration." },
    ],
    actionLabel: "View ticket information",
    actionHref: "/tickets",
  },
  tickets: {
    eyebrow: "Ticket categories · Reservations",
    title: "Tickets & VIP",
    intro: "Ticket categories and reservation details will be published here when the official booking information is ready.",
    sections: [
      { title: "General admission", body: "General admission availability, pricing, and purchase instructions will be announced with the official ticket release." },
      { title: "VIP experience", body: "VIP access and hospitality inclusions are being finalised. Confirmed details will appear here before reservations open." },
      { title: "Groups & corporate bookings", body: "Group and corporate reservation information will be available through the event team once booking opens." },
    ],
    actionLabel: "Ask about ticket updates",
    actionHref: "/contact",
  },
  venue: {
    eyebrow: "Venue · Accommodation · Visitor information",
    title: "Venue & Travel",
    intro: "Plan your visit with venue, accommodation, and travel information. Confirmed guidance will be added as event arrangements are finalised.",
    sections: [
      { title: "Venue information", body: "The reference artwork names La Palm Royal Beach Hotel. The final venue and address should be confirmed before travel plans are made." },
      { title: "Getting to Accra", body: "Visitor guidance for airport transfers, local transport, and arrival timing will be published with the confirmed venue details." },
      { title: "Where to stay", body: "Accommodation suggestions and visitor resources will be added once the event location and partner arrangements are confirmed." },
    ],
    actionLabel: "Ask a travel question",
    actionHref: "/contact",
  },
  partners: {
    eyebrow: "Sponsorship · Corporate opportunities",
    title: "Partners",
    intro: "Join a landmark celebration connecting music, culture, and Ghana's 70th anniversary with audiences in Ghana and across the diaspora.",
    sections: [
      { title: "Sponsorship", body: "Partnership opportunities can support the concert, cultural programming, hospitality, and audience experiences." },
      { title: "Corporate hospitality", body: "Corporate guest and hospitality options will be shared as the event programme and ticket packages are confirmed." },
      { title: "Work with the event team", body: "Organisations interested in sponsorship or collaboration can contact the team to begin a conversation." },
    ],
    actionLabel: "Contact the team",
    actionHref: "/contact",
  },
  media: {
    eyebrow: "News · Interviews · Photos · Video",
    title: "Media",
    intro: "Follow announcements and access approved media materials for the Ghana at 70 Homecoming Concert.",
    sections: [
      { title: "News and announcements", body: "Concert news, programme updates, and public announcements will be collected here." },
      { title: "Interviews and video", body: "Artist interviews, event previews, and video features will be added as they are released." },
      { title: "Photographs and press materials", body: "Approved event photography, logos, and press resources will be made available to media contacts." },
    ],
    actionLabel: "Make a media enquiry",
    actionHref: "/contact",
  },
  contact: {
    eyebrow: "Enquiries · Frequently asked questions",
    title: "Contact",
    intro: "Need help with the concert, ticket announcements, partnerships, or media? Find the right enquiry path below.",
    sections: [
      { title: "Event enquiries", body: "Questions about the programme, accessibility, or event updates can be sent to the event team. Contact details will be published here." },
      { title: "Tickets and VIP", body: "Ticket pricing and reservation links have not been announced yet. Check the ticket page for updates before making a booking." },
      { title: "Frequently asked questions", body: "Confirmed information about venue access, timing, travel, and guest services will be added as event plans are finalised." },
    ],
    actionLabel: "See ticket updates",
    actionHref: "/tickets",
  },
};

export default function EventInfoPage({ page }: { page: PageKey }) {
  const content = pageContent[page];

  if (page === "legend") return <LegendPage />;

  if (page === "experience" || page === "tickets" || page === "venue" || page === "partners" || page === "media") {
    return <ComingSoonPage page={page} />;
  }

  if (page === "contact") {
    return (
      <main className={`${homepageStyles.page} ${styles.contactLayout}`}>
        <EventHeader />
        <section className={styles.contactContent} aria-labelledby="contact-title">
          <p className={styles.eyebrow}><span />We’re here to help</p>
          <h1 id="contact-title">Contact <em>the team.</em></h1>
          <p className={styles.contactIntro}>Choose a topic below to find the latest information about the Ghana @ 70 Homecoming Concert.</p>
          <div className={styles.contactOptions}>
            <Link href="/tickets"><span>01</span><strong>Tickets &amp; VIP</strong><small>Ticket announcements and reservations</small><i aria-hidden="true">→</i></Link>
            <Link href="/partners"><span>02</span><strong>Partnerships</strong><small>Sponsorship and corporate opportunities</small><i aria-hidden="true">→</i></Link>
            <Link href="/media"><span>03</span><strong>Media enquiries</strong><small>News, interviews, and press materials</small><i aria-hidden="true">→</i></Link>
          </div>
          <p className={styles.contactNote}>More event information will be added as details are confirmed.</p>
        </section>
        <EventFooter homeHref="/" />
      </main>
    );
  }

  return (
    <main className={`${homepageStyles.page} ${page === "homecoming" ? styles.homecomingLayout : ""}`}>
      <EventHeader />
      <div className={`${styles.pageWrap} ${page === "homecoming" ? styles.homecomingPage : ""}`}>
        <nav className={styles.breadcrumbs} aria-label="Breadcrumb" data-scroll-reveal={page === "homecoming" ? "" : undefined}>
          <Link href="/">Home</Link><span aria-hidden="true">/</span><span>{content.title}</span>
        </nav>
        <header className={styles.pageHero}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow} data-scroll-reveal={page === "homecoming" ? "" : undefined}><span />{content.eyebrow}</p>
            <h1 data-scroll-reveal={page === "homecoming" ? "" : undefined} data-reveal-delay="100">{content.title}{content.titleAccent && <><br /><em>{content.titleAccent}</em></>}</h1>
            <p data-scroll-reveal={page === "homecoming" ? "" : undefined} data-reveal-delay="200">{content.intro}</p>
          </div>
          {page !== "homecoming" && <Image className={styles.heroLogo} src="/new/burning-logo.png" alt="" width={1344} height={756} />}
          <span className={styles.heroNumber} aria-hidden="true" data-scroll-parallax={page === "homecoming" ? "" : undefined}>{page === "homecoming" ? "★" : "70"}</span>
        </header>
        <section className={styles.sectionGrid} aria-label={`${content.title} information`}>
          {content.sections.map((section, index) => (
            <article
              className={`${styles.infoCard} ${page === "homecoming" ? styles.homecomingCard : ""} ${page === "homecoming" && section.id === "joomajo" ? styles.joomajoCard : ""}`}
              id={page === "homecoming" ? section.id : undefined}
              key={section.title}
              style={page === "homecoming" && section.image ? { "--card-image": `url("${section.image}")` } as CSSProperties : undefined}
              data-scroll-reveal={page === "homecoming" ? "" : undefined}
              data-reveal-delay={page === "homecoming" ? String((index % 3) * 100) : undefined}
              data-scroll-parallax={page === "homecoming" && section.image ? "" : undefined}
            >
              <span className={styles.cardIndex} data-scroll-reveal={page === "homecoming" ? "" : undefined} data-reveal-delay="60">0{index + 1}</span>
              <h2 data-scroll-reveal={page === "homecoming" ? "" : undefined} data-reveal-delay="120">{section.title}</h2>
              <p data-scroll-reveal={page === "homecoming" ? "" : undefined} data-reveal-delay="180">{section.body}</p>
            </article>
          ))}
        </section>
        {content.closingLine && <blockquote className={styles.homecomingMotto} data-scroll-reveal data-reveal-delay="100">{content.closingLine}</blockquote>}
        {content.sources && <aside className={styles.sources} aria-label="Biography sources">
          <span>Biography references</span>
          {content.sources.map((source) => <a href={source.href} key={source.href} target="_blank" rel="noreferrer">{source.label} ↗</a>)}
        </aside>}
        <section className={`${styles.pageCta} ${page === "homecoming" ? styles.homecomingCta : ""}`} data-scroll-reveal={page === "homecoming" ? "" : undefined}>
          <div data-scroll-reveal={page === "homecoming" ? "" : undefined} data-reveal-delay={page === "homecoming" ? "100" : undefined}><p>GHANA AT 70 · HOMECOMING CONCERT</p><h2>Be Part Of The Story.</h2></div>
          <Link href={content.actionHref} data-scroll-reveal={page === "homecoming" ? "" : undefined} data-reveal-delay={page === "homecoming" ? "200" : undefined}>{content.actionLabel}<span aria-hidden="true">→</span></Link>
        </section>
      </div>
      <EventFooter homeHref="/" reveal={page === "homecoming"} />
      {page === "homecoming" && <HomepageScrollEffects />}
    </main>
  );
}
