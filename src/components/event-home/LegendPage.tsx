import Image from "next/image";
import Link from "next/link";
import EventHeader from "./EventHeader";
import EventFooter from "./EventFooter";
import HomepageScrollEffects from "./HomepageScrollEffects";
import styles from "./LegendPage.module.scss";
import homepageStyles from "./EventHomepage.module.scss";

const featuredTracks = [
  "Marcus Garvey",
  "Slavery Days",
  "African Teacher",
  "Identity",
  "Jah Nuh Dead",
  "The World Should Know",
  "Christopher Columbus",
];

// Used by the temporarily hidden videos section
// const videoFeatures = [
//   { title: "Slavery Days", label: "Official audio · Marcus Garvey", videoId: "kPRNcLKNE5c" },
//   { title: "African Teacher", label: "Official audio · Hail H.I.M.", videoId: "AFky4_XpB6c" },
// ];

export default function LegendPage() {
  return (
    <main className={`${homepageStyles.page} ${styles.page}`}>
      <EventHeader />
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}><span />GHANA AT 70 · HOMECOMING CONCERT</p>
          <h1><span>The Man.</span><em>The Music.</em><span>The Message.</span></h1>
          <div className={styles.lead}>
            <p>A music-maker, community icon, educator, spiritual uplifter; Burning Spear’s importance to culture existed before the media spotlight, and has only grown since.</p>
            <p>For nearly four decades and more than 25 albums, he has carried the torch of the gospel of political activist Marcus Garvey, promoting self-determination and self-reliance for African descendants through lyrics and rhythms that truly deliver the messages of peace and love to all.</p>
            <p>Not surprisingly, Burning Spear’s path in music began with a fateful encounter with Bob Marley. Both were living in the St. Ann’s parish of Jamaica. As Spear (born Winston Rodney) recalls, “The way the whole thing came about is that I found myself moving along up in the hills of St. Ann’s and I ran into Bob at the same time. And Bob was going to his farm. The man was moving with a donkey and some buckets and a fork, and cutlass and plants. We just reason man-to-man and I-man say wherein I would like to get involved in the music business. And Bob says, ‘All right, just check Studio One’.” It was there that Spear recorded his first two classic albums, Burning Spear and Rocking Time.</p>
          </div>
          <a className={styles.heroLink} href="https://en.wikipedia.org/wiki/Burning_Spear" target="_blank" rel="noreferrer"><span className={styles.playIcon} aria-hidden="true">▶</span>Discover His Story</a>
        </div>
        <div className={styles.heroImage}>
          <Image src="/slider/slider-01.jpg" alt="Burning Spear performing live" fill priority sizes="(max-width: 800px) 100vw, 60vw" />
          <div className={styles.imageShade} />
        </div>
        <span className={styles.heroMark} aria-hidden="true">SPEAR</span>
      </section>

      {/* Temporarily hidden
      <section className={styles.legacy} id="the-legacy" data-scroll-reveal>
        <div className={styles.legacyIntro}>
          <p className={styles.eyebrow}><span />A VOICE ROOTED IN HISTORY</p>
          <h2>A sound that carries <em>memory forward.</em></h2>
          <p>For generations, Burning Spear’s songs have carried stories of African consciousness, freedom and unity. His work brings history into the present and gives listeners a lasting invitation to remember, reflect and reconnect.</p>
        </div>
        <div className={styles.legacyAside}>
          <span className={styles.quoteMark}>“</span>
          <p>Music with purpose. A message that lives on.</p>
          <span>THE LEGACY OF BURNING SPEAR</span>
        </div>
      </section>

      <section className={styles.journey} aria-label="Burning Spear's musical journey">
        <article data-scroll-reveal data-reveal-delay="0"><div className={styles.journeyTop}><span className={styles.journeyIcon} aria-hidden="true">♪</span><span>01 <i /> THE MAN</span></div><h3>Winston Rodney</h3><p>The Jamaican singer and songwriter whose voice became known around the world as Burning Spear.</p><span className={styles.journeyAccent} aria-hidden="true" /></article>
        <article data-scroll-reveal data-reveal-delay="100"><div className={styles.journeyTop}><span className={styles.journeyIcon} aria-hidden="true">✦</span><span>02 <i /> THE BEGINNING</span></div><h3>A voice finds its path</h3><p>An early encounter with Bob Marley led Rodney toward Studio One, where his first classic recordings took shape.</p><span className={styles.journeyAccent} aria-hidden="true" /></article>
        <article data-scroll-reveal data-reveal-delay="200"><div className={styles.journeyTop}><span className={styles.journeyIcon} aria-hidden="true">◉</span><span>03 <i /> THE MESSAGE</span></div><h3>Music with purpose</h3><p>His songs carry the call for African self-determination and self-reliance inspired by Marcus Garvey.</p><span className={styles.journeyAccent} aria-hidden="true" /></article>
      </section>

      <section className={styles.awards} aria-labelledby="awards-title" data-scroll-reveal>
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}><span />RECOGNISED AROUND THE WORLD</p>
          <h2 id="awards-title">A legacy <em>honoured.</em></h2>
          <p>Two Grammy wins for Best Reggae Album recognise a career built on conviction and musical excellence.</p>
        </div>
        <div className={styles.awardGrid}>
          <article className={styles.awardCard} data-scroll-reveal data-reveal-delay="100">
            <span className={styles.awardNumber}>01</span><span className={styles.grammyIcon} aria-hidden="true">✦</span>
            <p>42nd Annual Grammy Awards · 2000</p><h3>Calling Rastafari</h3><span>Best Reggae Album · Winner</span>
          </article>
          <article className={styles.awardCard} data-scroll-reveal data-reveal-delay="200">
            <span className={styles.awardNumber}>02</span><span className={styles.grammyIcon} aria-hidden="true">✦</span>
            <p>51st Annual Grammy Awards · 2009</p><h3>Jah Is Real</h3><span>Best Reggae Album · Winner</span>
          </article>
        </div>
        <a className={styles.sourceLink} href="https://www.grammy.com/artists/burning-spear/10824/" target="_blank" rel="noreferrer">Explore Grammy recognition <span aria-hidden="true">↗</span></a>
      </section>
      */}

      <section className={styles.music} aria-labelledby="music-title" data-scroll-reveal>
        <div className={styles.musicHeading}>
          <div><p className={styles.eyebrow}><span />A SOUNDTRACK OF FREEDOM</p><h2 id="music-title">The music <em>lives on.</em></h2></div>
          <p>Seven essential tracks. One unmistakable voice. Explore the music that continues to move across generations.</p>
        </div>
        <div className={styles.musicGrid}>
          <div className={styles.trackList}>
            {featuredTracks.map((track, index) => (
              <a href={`https://open.spotify.com/search/${encodeURIComponent(`Burning Spear ${track}`)}`} target="_blank" rel="noreferrer" className={styles.track} key={track}>
                <span>0{index + 1}</span><strong>{track}</strong><i aria-hidden="true">↗</i>
              </a>
            ))}
          </div>
          <div className={styles.spotifyPanel}>
            <div className={styles.spotifyHeading}><span className={styles.spotifyIcon}>●</span><div><strong>Listen to Burning Spear</strong><span>Selected tracks on Spotify</span></div><span className={styles.nowPlaying}>LISTEN</span></div>
            <iframe title="Burning Spear selected music on Spotify" src="https://open.spotify.com/embed/playlist/37i9dQZF1DZ06evO3N6Sie?utm_source=generator" width="100%" height="352" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" />
            <a href="https://open.spotify.com/playlist/37i9dQZF1DZ06evO3N6Sie" target="_blank" rel="noreferrer">Open playlist on Spotify <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>

      {/* Temporarily hidden
      <section className={styles.videos} aria-labelledby="videos-title" data-scroll-reveal>
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}><span />WATCH · LISTEN · REMEMBER</p>
          <h2 id="videos-title">The voice. <em>In motion.</em></h2>
          <p>Officially distributed recordings from Burning Spear’s catalogue.</p>
        </div>
        <div className={styles.videoGrid}>
          {videoFeatures.map((video) => (
            <article className={styles.videoCard} key={video.videoId} data-scroll-reveal data-reveal-delay="100">
              <div className={styles.videoFrame}><iframe title={`Burning Spear — ${video.title}`} src={`https://www.youtube-nocookie.com/embed/${video.videoId}`} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen loading="lazy" /></div>
              <p>{video.label}</p><h3>{video.title}</h3>
            </article>
          ))}
        </div>
        <a className={styles.channelLink} href="https://www.youtube.com/channel/UC-IgH9OyLNNio7nWEx9L2Kw" target="_blank" rel="noreferrer">Explore Burning Spear on YouTube <span aria-hidden="true">↗</span></a>
      </section>
      */}

      <section className={styles.closing} data-scroll-reveal>
        <span>GHANA @ 70 · HOMECOMING CONCERT</span>
        <h2>From Jamaica to Ghana,<br /><em>the spirit comes home.</em></h2>
        <Link href="/tickets">Be part of the story <span aria-hidden="true">→</span></Link>
      </section>
      <EventFooter homeHref="/" />
      <HomepageScrollEffects />
    </main>
  );
}
