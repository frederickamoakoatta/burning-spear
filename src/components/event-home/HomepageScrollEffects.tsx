"use client";

import { useEffect } from "react";

export default function HomepageScrollEffects() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const revealElements = document.querySelectorAll<HTMLElement>("[data-scroll-reveal]");
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("homepageScrollRevealed");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -7% 0px" });

    revealElements.forEach((element) => {
      element.style.setProperty("--reveal-delay", `${Number(element.dataset.revealDelay) || 0}ms`);
      revealObserver.observe(element);
    });

    const parallaxElements = document.querySelectorAll<HTMLElement>("[data-scroll-parallax]");
    let frame = 0;
    const updateParallax = () => {
      frame = 0;
      const viewportCenter = window.innerHeight / 2;
      parallaxElements.forEach((element) => {
        const rect = element.getBoundingClientRect();
        const distance = rect.top + rect.height / 2 - viewportCenter;
        const offset = Math.max(-34, Math.min(34, distance * -0.055));
        element.style.setProperty("--scroll-parallax", `${offset.toFixed(1)}px`);
      });
    };
    const queueParallaxUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener("scroll", queueParallaxUpdate, { passive: true });
    window.addEventListener("resize", queueParallaxUpdate);

    return () => {
      revealObserver.disconnect();
      window.removeEventListener("scroll", queueParallaxUpdate);
      window.removeEventListener("resize", queueParallaxUpdate);
      if (frame) window.cancelAnimationFrame(frame);
      revealElements.forEach((element) => {
        element.classList.remove("homepageScrollRevealed");
        element.style.removeProperty("--reveal-delay");
      });
      parallaxElements.forEach((element) => element.style.removeProperty("--scroll-parallax"));
    };
  }, []);

  return null;
}
