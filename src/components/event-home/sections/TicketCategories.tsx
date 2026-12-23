import styles from "./HomepageSections.module.scss";

export default function TicketCategories() {
  return (
    <section className={styles.ticketsSection} id="ticket-categories" aria-labelledby="tickets-title" data-scroll-reveal data-scroll-parallax>
      <div className={styles.sectionHeading}>
        <p className={styles.kicker}>Tickets & reservations</p>
        <h2 id="tickets-title">Tickets & <em>VIP.</em></h2>
        <p>We’re getting the details ready. Official ticket information will be announced soon.</p>
      </div>
      <div className={`${styles.ticketComingSoon} ${styles.ticketsCard}`} data-scroll-parallax>
        <span className={styles.ticketComingIcon} aria-hidden="true">
          <svg viewBox="0 0 48 48" fill="none"><path d="M8 15a4 4 0 0 0 0 8v6a4 4 0 0 0 0 8h32a4 4 0 0 0 0-8v-6a4 4 0 0 0 0-8H8Z" /><path d="M25 16v3m0 5v3m0 5v3" /></svg>
        </span>
        <div>
          <p className={styles.ticketComingKicker}>Ghana @ 70 · Homecoming Concert</p>
          <h3>Ticket sales open soon</h3>
          <p>General admission, VIP experiences, and booking details will be shared here once reservations are ready.</p>
        </div>
        <span className={styles.ticketComingBadge}><i /> Coming soon</span>
      </div>
    </section>
  );
}
