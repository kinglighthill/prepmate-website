"use client";

import { useEffect, useState } from "react";
import { IMG } from "../data";
import DownloadButton from "./DownloadButton";
import LaptopFrame from "./LaptopFrame";
import SectionHeader from "./SectionHeader";
import styles from "./ExploreScreens.module.css";

const DESKTOP_SLIDES = [
  IMG.screen2,
  IMG.screenPastQuestions,
  IMG.screenStudyPastQuestions,
  IMG.screenStudyNotes,
  IMG.screenLekkiSummary,
  IMG.screen1,
];

const MOBILE_SLIDES = [
  IMG.screenMobileHome,
  IMG.screenMobileSubjects,
  IMG.screenMobileCbt,
];

export default function ExploreScreens({
  variant = "section",
  deviceMode = "auto",
}: {
  variant?: "section" | "compact";
  deviceMode?: "auto" | "desktop" | "mobile";
}) {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const useMobileSlides =
    deviceMode === "mobile" || (deviceMode === "auto" && isMobile);
  const slides = useMobileSlides ? MOBILE_SLIDES : DESKTOP_SLIDES;
  const slideCount = slides.length;
  const activeIndex = index % slideCount;
  const prev = () => setIndex((i) => (i - 1 + slideCount) % slideCount);
  const next = () => setIndex((i) => (i + 1) % slideCount);
  const activeSlide = slides[activeIndex];
  const screenAlt = `Prepmate app screen ${activeIndex + 1} of ${slideCount}`;
  // The compact variant is a page hero (LCP); the full section sits below the fold.
  const imgLoading =
    variant === "compact"
      ? ({ fetchPriority: "high" } as const)
      : ({ loading: "lazy", decoding: "async" } as const);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 809px)");
    const updateIsMobile = () => setIsMobile(media.matches);

    updateIsMobile();
    media.addEventListener("change", updateIsMobile);
    return () => media.removeEventListener("change", updateIsMobile);
  }, []);

  useEffect(() => {
    if (isPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setIndex((i) => (i + 1) % slideCount);
    }, 4200);
    return () => window.clearInterval(intervalId);
  }, [isPaused, slideCount]);

  return (
    <section
      className={`${styles.section} ${variant === "compact" ? styles.compact : ""}`}
    >
      {variant === "section" && (
        <SectionHeader
          tag="User interface"
          title="Explore Screens"
          subtitle="Check out the app's interface and experience in pictures."
        />
      )}

      <div
        className={styles.carousel}
        role="region"
        aria-roledescription="carousel"
        aria-label="App screens"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
      >
        <button type="button" className={`${styles.arrow} ${styles.left}`} onClick={prev} aria-label="Previous screen">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m15 6-6 6 6 6" />
          </svg>
        </button>

        {useMobileSlides ? (
          <div className={styles.phone}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img {...imgLoading} className={styles.phoneFrame} src={IMG.phoneFrame} alt="" />
            <div className={styles.phoneScreen}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img {...imgLoading} key={activeSlide} className={styles.screen} src={activeSlide} alt={screenAlt} />
            </div>
          </div>
        ) : (
          <LaptopFrame className={styles.laptop}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img {...imgLoading} key={activeSlide} className={styles.screen} src={activeSlide} alt={screenAlt} />
          </LaptopFrame>
        )}

        <button type="button" className={`${styles.arrow} ${styles.right}`} onClick={next} aria-label="Next screen">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 6 6 6-6 6" />
          </svg>
        </button>
      </div>

      <div className={styles.dots}>
        {slides.map((slide, i) => (
          <button
            key={slide}
            type="button"
            className={`${styles.dot} ${i === activeIndex ? styles.dotActive : ""}`}
            onClick={() => setIndex(i)}
            aria-label={`Show screen ${i + 1}`}
            aria-current={i === activeIndex}
          />
        ))}
      </div>

      {variant === "section" && <DownloadButton />}
    </section>
  );
}
