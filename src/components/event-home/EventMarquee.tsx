"use client";

import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import styles from "./EventMarquee.module.scss";

const items = [
  { mark: "70", title: "A National Celebration", detail: "Ghana at 70" },
  { mark: "✊", title: "African & Caribbean", detail: "Unity" },
  { mark: "♫", title: "Live Reggae", detail: "Legend" },
  { mark: "♛", title: "Premium Beachfront", detail: "Experience" },
  { mark: "users", title: "Culture · Music · Heritage", detail: "· Lifestyle" },
];

export default function EventMarquee() {
  return (
    <section className={styles.strip} id="experience" aria-label="Concert highlights" data-scroll-reveal>
      <Swiper
        modules={[Autoplay]}
        className={styles.swiper}
        slidesPerView="auto"
        spaceBetween={0}
        speed={7200}
        loop
        autoplay={{ delay: 0, disableOnInteraction: false, pauseOnMouseEnter: true }}
        allowTouchMove
      >
        {[...items, ...items].map((item, index) => (
          <SwiperSlide className={styles.slide} key={`${item.title}-${index}`}>
            <div className={styles.item}>
              <span className={styles.orbit} aria-hidden="true"><i>
                {item.mark === "users" ? (
                  <svg viewBox="0 0 28 24" role="presentation">
                    <circle cx="14" cy="6" r="4" />
                    <circle cx="5" cy="9" r="3" />
                    <circle cx="23" cy="9" r="3" />
                    <path d="M6 21v-2a8 8 0 0 1 16 0v2H6Z" />
                    <path d="M1 20v-2a5 5 0 0 1 4-5m22 7v-2a5 5 0 0 0-4-5" />
                  </svg>
                ) : item.mark}
              </i></span>
              <p><strong>{item.title}</strong><small>{item.detail}</small></p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <span className={styles.edgeFade} aria-hidden="true" />
    </section>
  );
}
