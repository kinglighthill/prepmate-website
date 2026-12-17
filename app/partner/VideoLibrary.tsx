"use client";

import { useRef, useState } from "react";
import styles from "./partner.module.css";

export type PartnerVideo = { id: string; title: string; duration?: string };

const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;

function PlayIcon() {
  return (
    <span className={styles.play} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
      </svg>
    </span>
  );
}

/**
 * Main player plus the tutorial list. YouTube only loads once someone presses
 * play, so the page stays light: until then each video is just its thumbnail.
 */
export default function VideoLibrary({
  overview,
  tutorials,
  playlistUrl,
}: {
  overview: PartnerVideo;
  tutorials: PartnerVideo[];
  playlistUrl: string;
}) {
  const [current, setCurrent] = useState<PartnerVideo>(overview);
  const [playing, setPlaying] = useState(false);
  const playerRef = useRef<HTMLDivElement>(null);

  function play(video: PartnerVideo) {
    setCurrent(video);
    setPlaying(true);
    playerRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  return (
    <div className={styles.videoLibrary}>
      <div ref={playerRef} className={styles.player}>
        {playing ? (
          <iframe
            key={current.id}
            src={`https://www.youtube-nocookie.com/embed/${current.id}?autoplay=1&rel=0&modestbranding=1`}
            title={current.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            className={styles.playerCover}
            onClick={() => play(current)}
            aria-label={`Play video: ${current.title}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={thumb(current.id)} alt="" />
            <PlayIcon />
          </button>
        )}
      </div>
      <p className={styles.playerTitle}>
        Now showing: <strong>{current.title}</strong>
        {current.duration && <span> · {current.duration}</span>}
      </p>

      <ol className={styles.tutorials}>
        {tutorials.map((video, i) => {
          const active = playing && current.id === video.id;
          return (
            <li key={video.id}>
              <button
                type="button"
                className={`${styles.tutorial} ${active ? styles.tutorialActive : ""}`}
                onClick={() => play(video)}
                aria-current={active ? "true" : undefined}
              >
                <span className={styles.tutorialThumb}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={thumb(video.id)} alt="" loading="lazy" />
                  {video.duration && <span className={styles.duration}>{video.duration}</span>}
                </span>
                <span className={styles.tutorialTitle}>
                  <span className={styles.tutorialNum}>{String(i + 1).padStart(2, "0")}</span>
                  {video.title}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <a className={styles.playlistLink} href={playlistUrl} target="_blank" rel="noopener">
        Watch the full playlist on YouTube →
      </a>
    </div>
  );
}
