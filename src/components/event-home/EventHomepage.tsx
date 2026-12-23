import EventHeader from "./EventHeader";
import EventHeroSlider from "./EventHeroSlider";
import EventMarquee from "./EventMarquee";
import EventFooter from "./EventFooter";
import HomepageScrollEffects from "./HomepageScrollEffects";
import HomepageBackgroundAudio from "./HomepageBackgroundAudio";
import HomepageEventSections from "./sections/HomepageEventSections";
import styles from "./EventHomepage.module.scss";

export default function EventHomepage() {
  return (
    <main className={styles.page}>
      <EventHeader />
      <EventMarquee />
      <EventHeroSlider />
      <HomepageEventSections />
      <HomepageScrollEffects />
      <HomepageBackgroundAudio />

      <EventFooter />
    </main>
  );
}
