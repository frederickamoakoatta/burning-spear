"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./HomepageBackgroundAudio.module.scss";

export default function HomepageBackgroundAudio() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const startAudio = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.28;

    void startAudio();

    const resumeOnFirstInteraction = () => {
      void startAudio();
      window.removeEventListener("pointerdown", resumeOnFirstInteraction);
      window.removeEventListener("keydown", resumeOnFirstInteraction);
    };
    window.addEventListener("pointerdown", resumeOnFirstInteraction, { once: true });
    window.addEventListener("keydown", resumeOnFirstInteraction, { once: true });

    return () => {
      window.removeEventListener("pointerdown", resumeOnFirstInteraction);
      window.removeEventListener("keydown", resumeOnFirstInteraction);
      audio.pause();
    };
  }, [startAudio]);

  const toggleAudio = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }
    await startAudio();
  };

  return (
    <>
      <audio ref={audioRef} src="/audio/burningspears.m4a" loop preload="auto" />
      <button className={styles.control} type="button" onClick={toggleAudio} aria-label={isPlaying ? "Pause background music" : "Play background music"} aria-pressed={isPlaying}>
        <span className={styles.icon} aria-hidden="true">
          {isPlaying ? <svg viewBox="0 0 24 24"><path d="M4 10v4h3l5 4V6l-5 4H4Z" /><path d="M16 9a4 4 0 0 1 0 6m2-9a7 7 0 0 1 0 12" /></svg> : <svg viewBox="0 0 24 24"><path d="M4 10v4h3l5 4V6l-5 4H4Z" /><path d="m16 9 5 6m0-6-5 6" /></svg>}
        </span>
        <span>{isPlaying ? "Music On" : "Play Music"}</span>
        {isPlaying && <i className={styles.equalizer} aria-hidden="true"><b /><b /><b /></i>}
      </button>
    </>
  );
}
