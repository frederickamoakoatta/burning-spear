"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { loadHeroSlides } from "@/utils/heroSlides";
import styles from "./EventHomepage.module.scss";

const navigation = [
  { label: "Home", href: "/" },
  {
    label: "The Homecoming",
    href: "/homecoming",
    children: [
      { label: "Homecoming Overview", href: "/homecoming" },
      { label: "The Legend", href: "/legend" },
      { label: "The Experience", href: "/experience" },
    ],
  },
  { label: "Tickets & VIP", href: "/tickets" },
  { label: "Venue & Travel", href: "/venue-travel" },
  { label: "Partners", href: "/partners" },
  // { label: "Media", href: "/media" },
  { label: "Contact", href: "/contact" },
] as const;

export default function EventHeader() {
  const pathname = usePathname();
  const homecomingIsActive = ["/homecoming", "/legend", "/experience"].includes(pathname);
  const [homecomingOpen, setHomecomingOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Prepare the homepage slides in the background for visitors who land on another page.
  useEffect(() => { void loadHeroSlides(); }, []);

  return (
    <header className={styles.header}>
      <Link className={styles.logoLink} href="/" aria-label="Ghana at 70 Homecoming Concert home">
        <Image className={styles.siteLogo} src="/new/burning-logo.png" alt="Ghana at 70 Homecoming Concert" width={1344} height={756} priority />
      </Link>
      <nav className={[styles.navigation, mobileOpen ? styles.navigationOpen : ""].join(" ")} id="event-navigation" aria-label="Main navigation">
        {navigation.map((item) => "children" in item ? (
          <div
            className={`${styles.navDropdown} ${homecomingIsActive ? styles.activeNavDropdown : ""}`}
            key={item.href}
            onMouseEnter={() => setHomecomingOpen(true)}
            onMouseLeave={(event) => {
              if (!event.currentTarget.contains(document.activeElement)) setHomecomingOpen(false);
            }}
            onFocus={() => setHomecomingOpen(true)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHomecomingOpen(false);
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape") setHomecomingOpen(false);
            }}
          >
            <Link className={homecomingIsActive ? styles.activeNav : undefined} href={item.href} onClick={() => setMobileOpen(false)}>{item.label}<i className={`${styles.navCaret} ${homecomingOpen ? styles.navCaretOpen : ""}`} aria-hidden="true" /></Link>
            <div className={`${styles.dropdownMenu} ${homecomingOpen ? styles.dropdownOpen : ""}`}>
              {item.children.map((child) => <Link className={pathname === child.href ? styles.dropdownActive : undefined} href={child.href} key={child.label} onClick={() => setMobileOpen(false)}>{child.label}</Link>)}
            </div>
          </div>
        ) : <Link className={pathname === item.href ? styles.activeNav : undefined} key={item.href} href={item.href} onClick={() => setMobileOpen(false)}>{item.label}</Link>)}
      </nav>
      <Link className={styles.headerCta} href="/tickets">Ticket updates <span aria-hidden="true">↗</span></Link>
      <button className={[styles.mobileMenuToggle, mobileOpen ? styles.mobileMenuToggleOpen : ""].join(" ")} type="button" aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={mobileOpen} aria-controls="event-navigation" onClick={() => setMobileOpen((open) => !open)}>
        <span /><span /><span />
      </button>
    </header>
  );
}
