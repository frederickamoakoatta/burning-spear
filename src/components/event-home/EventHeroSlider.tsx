"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import type { Swiper as SwiperInstance } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import { getLoadedHeroSlides, heroImageProps, loadHeroSlides } from "@/utils/heroSlides";
import styles from "./EventHeroSlider.module.scss";

// Keeps the hero text in place, with no image, until the slide list arrives.
const pendingSlides = [""];

export default function EventHeroSlider() {
  const [slides, setSlides] = useState(() => getLoadedHeroSlides() ?? pendingSlides);
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null);

  useEffect(() => {
    if (slides !== pendingSlides) return;
    let isActive = true;

    void loadHeroSlides().then((images) => {
      if (isActive) setSlides(images);
    });

    return () => { isActive = false; };
  }, [slides]);

  return (
    <section className={styles.hero} id="top" aria-label="Ghana at 70 Homecoming Concert">
      <Swiper
        key={slides.join("|")}
        className={styles.swiper}
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={1300}
        loop={slides.length > 1}
        autoplay={slides.length > 1 ? {
          delay: 5000,
          disableOnInteraction: false,
        } : false}
        pagination={{ clickable: true, el: `.${styles.pagination}` }}
        onSwiper={setSwiper}
        aria-roledescription="carousel"
      >
        {slides.map((image, index) => (
          <SwiperSlide key={image} className={styles.slide}>
            {image && (
              <Image
                {...heroImageProps}
                className={styles.slideImage}
                src={image}
                alt=""
                loading="eager"
                decoding="sync"
                fetchPriority={index === 0 ? "high" : "auto"}
              />
            )}
            <div className={styles.imageTint} aria-hidden="true" />
            <div className={styles.content}>
              {/* <p className={styles.eyebrow} id="artist"><span /><span className={styles.eyebrowDesktop}>HomeComing with Burning Spear · Accra, Ghana</span><span className={styles.eyebrowMobile}>Ghana @ 70 · Accra</span></p> */}
              <h1>Ghana <em>@ 70</em> Homecoming Concert featuring <span className={styles.artistName}>Burning Spear</span>.</h1>
              <p className={styles.description}>One night celebrating Ghanaian independence, African music, and the voices that carry our story around the world.</p>
              <div className={styles.actions}>
                <Link className={styles.primaryButton} href="#updates">Get ticket updates <span aria-hidden="true">→</span></Link>
                <Link className={styles.secondaryButton} href="#experience"><span className={styles.playIcon} aria-hidden="true">▶</span> Discover the experience</Link>
              </div>
            </div>
            <div className={styles.imageCounter}><span>0{index + 1}</span><i /> GHANA · ACCRA · 2027</div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className={styles.controls}>
        <div className={styles.pagination} aria-label="Choose a slide" />
        <div className={styles.arrows}>
          <button type="button" onClick={() => swiper?.slidePrev()} aria-label="Previous slide" disabled={slides.length < 2}>←</button>
          <button type="button" onClick={() => swiper?.slideNext()} aria-label="Next slide" disabled={slides.length < 2}>→</button>
        </div>
      </div>

      <div className={styles.heroMeta}>
        <div><span className={styles.metaIcon} aria-hidden="true">◷</span><p><small>When</small><strong>March 7, 2027</strong></p></div>
        <div><span className={styles.metaIcon} aria-hidden="true">⌖</span><p><small>Where</small><strong><span className={styles.metaDesktop}>La Palm Royal Beach Hotel</span><span className={styles.metaMobile}>La Palm Royal</span></strong></p></div>
      </div>
      <div className={styles.flagRule} aria-hidden="true"><span /><span /><span /></div>
    </section>
  );
}
