import EventCountdown from "./EventCountdown";
import PromotionalVideo from "./PromotionalVideo";
import EventHighlights from "./EventHighlights";
import TicketCategories from "./TicketCategories";
import SponsorSection from "./SponsorSection";
import NewsletterRegistration from "./NewsletterRegistration";

export default function HomepageEventSections() {
  return (
    <>
    <EventHighlights />
    <PromotionalVideo />
      <TicketCategories />
      <EventCountdown />
      <SponsorSection />
      <NewsletterRegistration />
    </>
  );
}
