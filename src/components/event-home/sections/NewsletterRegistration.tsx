import styles from "./HomepageSections.module.scss";

export default function NewsletterRegistration() {
  return (
    <section className={styles.newsletterSection} id="newsletter-registration" aria-labelledby="newsletter-title" data-scroll-reveal>
      <span className={styles.newsletterStar} aria-hidden="true" data-scroll-parallax>★</span>
      <div className={styles.newsletterCopy}>
        <p className={styles.newsletterKicker}>Stay connected</p>
        <h2 id="newsletter-title">Get The <em>Good News</em><br />First<span>.</span></h2>
        <p>Announcements, ticket updates, and stories from the Ghana at 70 Homecoming Concert.</p>
      </div>
      <form className={styles.newsletterForm}>
        <label htmlFor="newsletter-email">
          <span className={styles.newsletterMailIcon} aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="1.5" /><path d="m4 7 8 6 8-6" /></svg></span>
          Your email address
        </label>
        <div className={styles.newsletterControls}>
          <div className={styles.newsletterInputWrap}>
            <span aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="1.5" /><path d="m4 7 8 6 8-6" /></svg></span>
            <input id="newsletter-email" type="email" name="email" placeholder="you@example.com" autoComplete="email" />
          </div>
          <button type="button">Register Now <span aria-hidden="true">→</span></button>
        </div>
        <small><span className={styles.newsletterLock} aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 5v2" /></svg></span> Newsletter registration will open when the mailing list is ready.</small>
      </form>
    </section>
  );
}
