'use client';

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import type { YouthVideo } from "@/constants/jovenes";
import style from "./style.module.css";

interface Props {
  videos: YouthVideo[];
}

export const YouthVideos = ({ videos }: Props) => {
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const [failed, setFailed] = useState<number[]>([]);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const failedFocusRef = useRef<number | null>(null);

  // A pressed card swaps its button for the <video>, so move focus to the player.
  useEffect(() => {
    if (playingIndex !== null) videoRef.current?.focus();
  }, [playingIndex]);

  // When a video fails, its <video> is removed: give focus back to that card's "Try again" button.
  useEffect(() => {
    const index = failedFocusRef.current;
    if (index === null) return;
    failedFocusRef.current = null;
    sectionRef.current?.querySelector<HTMLButtonElement>(`button[data-index="${index}"]`)?.focus();
  }, [failed]);

  if (videos.length === 0) return null;

  const play = (index: number) => {
    setFailed((current) => current.filter((i) => i !== index));
    setPlayingIndex(index);
  };

  const fail = (index: number) => {
    failedFocusRef.current = index;
    setFailed((current) => (current.includes(index) ? current : [...current, index]));
    setPlayingIndex((current) => (current === index ? null : current));
  };

  return (
    <section ref={sectionRef} id="videos" className={style.videos_section} aria-labelledby="youth-videos-title">
      <div className={style.videos_inner}>
        <p className={style.videos_eyebrow}>Videos</p>
        <h2 id="youth-videos-title" className={style.videos_title}>Watch a Friday in motion</h2>

        <div className={style.videos_grid}>
          {videos.map((video, index) => {
            const isPlaying = playingIndex === index;
            const hasFailed = failed.includes(index);

            return (
              <article key={video.src} className={style.card}>
                {isPlaying ? (
                  <div className={style.frame}>
                    <video
                      ref={videoRef}
                      className={style.player}
                      src={video.src}
                      poster={video.poster}
                      aria-label={video.title}
                      controls
                      playsInline
                      autoPlay
                      preload="auto"
                      tabIndex={-1}
                      onError={() => fail(index)}
                    />
                  </div>
                ) : (
                  <button
                    type="button"
                    className={`${style.frame} ${style.frame_button}`}
                    data-index={index}
                    aria-label={hasFailed ? `Try again: ${video.title}` : `Play video: ${video.title}`}
                    onClick={() => play(index)}
                  >
                    <img
                      className={style.poster}
                      src={video.poster}
                      alt=""
                      loading="lazy"
                    />
                    {hasFailed ? (
                      <span className={style.error} role="alert">
                        This video could not be loaded.
                      </span>
                    ) : (
                      <span className={style.play} aria-hidden="true">
                        <svg width="28" height="28" viewBox="0 0 28 28">
                          <path d="M9 5.5v17l14-8.5-14-8.5Z" fill="currentColor" />
                        </svg>
                      </span>
                    )}
                  </button>
                )}
                <h3 className={style.card_title}>{video.title}</h3>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
