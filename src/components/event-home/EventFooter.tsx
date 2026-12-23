import Image from "next/image";
import Link from "next/link";
import homepageStyles from "./EventHomepage.module.scss";

export default function EventFooter({ homeHref = "#top", reveal = false }: { homeHref?: string; reveal?: boolean }) {
  return (
    <footer className={homepageStyles.footer} data-scroll-reveal={reveal ? "" : undefined}>
      <Link className={homepageStyles.logoLink} href={homeHref} aria-label="Ghana at 70 Homecoming Concert home">
        <Image className={homepageStyles.footerLogo} src="/new/burning-logo.png" alt="Ghana at 70 Homecoming Concert" width={1344} height={756} />
      </Link>
      <p>Celebrating freedom, music, and home.</p>
      <span>© JooMaJo Entertainment · Ghana @ 70 Homecoming Concert</span>
    </footer>
  );
}
