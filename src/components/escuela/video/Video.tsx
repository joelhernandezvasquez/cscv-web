'use client';

/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useState } from "react";
import type { EscuelaPhoto, EscuelaVideo as EscuelaVideoData } from "@/constants/escuela";
import style from "./style.module.css";

interface EscuelaMediaProps {
  photos: EscuelaPhoto[];
  videos: EscuelaVideoData[];
  poster: string;
}

type Tab = 'fotos' | 'video';

const YOUTUBE_ID = /(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/;

export const EscuelaVideo = ({ photos, videos, poster }: EscuelaMediaProps) => {
  const hasPhotos = photos.length > 0;
  const [tab, setTab] = useState<Tab>(hasPhotos ? 'fotos' : 'video');
  const [open, setOpen] = useState<number | null>(null);

  const step = useCallback(
    (direction: number) => setOpen(current => current === null ? null : (current + direction + photos.length) % photos.length),
    [photos.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(null);
      if (event.key === 'ArrowLeft') step(-1);
      if (event.key === 'ArrowRight') step(1);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, step]);

  const tabs: { id: Tab; label: string }[] = [{ id: 'fotos', label: 'Fotos' }, { id: 'video', label: 'Video' }];
  const activePhoto = open === null ? null : photos[open];

  return (
    <section id="galeria" className={style.video_section}>
      <div className={style.video_header}>
        <div>
          <p className={style.video_eyebrow}>Vive la Escuela</p>
          <h2 className={style.video_title}>{hasPhotos ? 'Galería y video' : 'Video'}</h2>
        </div>

        {hasPhotos && (
          <div className={style.video_tabs} role="tablist" aria-label="Galería o video">
            {tabs.map(item => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={tab === item.id}
                className={`${style.video_tab} ${tab === item.id ? style.video_tab_active : ''}`}
                onClick={() => setTab(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {hasPhotos && tab === 'fotos' && (
        <div className={style.gallery}>
          {photos.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              className={`${style.photo} ${photo.wide ? style.photo_wide : ''} ${photo.tall ? style.photo_tall : ''}`}
              aria-label={`Ampliar foto: ${photo.alt}`}
              onClick={() => setOpen(index)}
            >
              <img
                className={style.photo_image}
                src={photo.src}
                alt={photo.alt}
                style={photo.position ? { objectPosition: photo.position } : undefined}
                loading="lazy"
              />
            </button>
          ))}
        </div>
      )}

      {(!hasPhotos || tab === 'video') && (
        videos.length > 0 ? (
          <div className={style.videos}>
            {videos.map((item, index) => {
              const youtubeId = item.youtubeUrl?.match(YOUTUBE_ID)?.[1];
              const label = item.title ?? `Video ${index + 1} de la Escuela`;
              return (
                <figure key={item.file ?? item.youtubeUrl ?? index} className={style.video_item}>
                  <div className={style.video_card}>
                    {youtubeId ? (
                      <iframe
                        className={style.video_frame}
                        src={`https://www.youtube.com/embed/${youtubeId}?rel=0`}
                        title={label}
                        allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        loading="lazy"
                      />
                    ) : (
                      <video className={style.video_frame} src={item.file} aria-label={label} controls playsInline preload="metadata"/>
                    )}
                  </div>
                  {item.title && <figcaption className={style.video_caption}>{item.title}</figcaption>}
                </figure>
              );
            })}
          </div>
        ) : (
          <div className={style.video_panel}>
            <img className={style.video_image} src={poster} alt="" loading="lazy"/>
            <div className={style.video_content}>
              <span className={style.video_play} aria-hidden="true">▶</span>
              <p className={style.video_name}>Video de la Escuela</p>
              <p className={style.video_soon}>Próximamente</p>
            </div>
          </div>
        )
      )}

      {activePhoto && (
        <div className={style.lightbox} role="dialog" aria-modal="true" aria-label={activePhoto.alt} onClick={() => setOpen(null)}>
          <img className={style.lightbox_image} src={activePhoto.src} alt={activePhoto.alt} onClick={event => event.stopPropagation()}/>
          {photos.length > 1 && (
            <>
              <button type="button" className={`${style.lightbox_arrow} ${style.lightbox_prev}`} aria-label="Anterior" onClick={event => { event.stopPropagation(); step(-1); }}>←</button>
              <button type="button" className={`${style.lightbox_arrow} ${style.lightbox_next}`} aria-label="Siguiente" onClick={event => { event.stopPropagation(); step(1); }}>→</button>
            </>
          )}
          <button type="button" className={style.lightbox_close} aria-label="Cerrar" onClick={() => setOpen(null)}>✕</button>
        </div>
      )}
    </section>
  );
};
