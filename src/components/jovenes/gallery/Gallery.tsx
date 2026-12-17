'use client';

/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useRef, useState } from "react";
import type { YouthPhoto } from "@/constants/jovenes";
import style from "./style.module.css";

interface Props {
  photos: YouthPhoto[];
}

export const YouthGallery = ({ photos }: Props) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  const total = photos.length;
  const isOpen = openIndex !== null;

  const open = (index: number, opener: HTMLElement) => {
    openerRef.current = opener;
    setOpenIndex(index);
  };

  const close = useCallback(() => {
    setOpenIndex(null);
  }, []);

  const step = useCallback((delta: number) => {
    setOpenIndex((current) => {
      if (current === null || total < 2) return current;
      return (current + delta + total) % total;
    });
  }, [total]);

  // Scroll lock, keyboard handling and focus management while the lightbox is open.
  useEffect(() => {
    if (!isOpen) return;

    const body = document.body;
    const previousOverflow = body.style.overflow;
    const previousPadding = body.style.paddingRight;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    body.style.overflow = 'hidden';
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;

    closeRef.current?.focus();
    const opener = openerRef.current;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        step(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        step(1);
      } else if (event.key === 'Tab') {
        const focusable = dialogRef.current?.querySelectorAll<HTMLElement>('button');
        if (!focusable || focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;
        if (event.shiftKey && active === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        } else if (!dialogRef.current?.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPadding;
      opener?.focus();
    };
  }, [isOpen, close, step]);

  if (total === 0) return null;

  const current = openIndex !== null ? photos[openIndex] : null;

  return (
    <section id="gallery" className={style.gallery_section} aria-labelledby="youth-gallery-title">
      <div className={style.gallery_inner}>
        <p className={style.gallery_eyebrow}>Moments</p>
        <h2 id="youth-gallery-title" className={style.gallery_title}>See what a Friday looks like</h2>

        <div className={style.gallery_grid}>
          {photos.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              className={`${style.tile} ${photo.wide ? style.tile_wide : ''} ${photo.tall ? style.tile_tall : ''}`}
              aria-label={`Enlarge photo: ${photo.alt}`}
              onClick={(event) => open(index, event.currentTarget)}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                style={photo.position ? { objectPosition: photo.position } : undefined}
              />
            </button>
          ))}
        </div>
      </div>

      {current && openIndex !== null && (
        <div
          ref={dialogRef}
          className={style.lightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <button
            ref={closeRef}
            type="button"
            className={`${style.lb_btn} ${style.lb_close}`}
            aria-label="Close photo viewer"
            onClick={close}
          >
            ✕
          </button>

          {total > 1 && (
            <button
              type="button"
              className={`${style.lb_btn} ${style.lb_prev}`}
              aria-label="Previous photo"
              onClick={() => step(-1)}
            >
              ←
            </button>
          )}

          <img
            key={current.src}
            className={style.lb_image}
            src={current.src}
            alt={current.alt}
          />

          {total > 1 && (
            <button
              type="button"
              className={`${style.lb_btn} ${style.lb_next}`}
              aria-label="Next photo"
              onClick={() => step(1)}
            >
              →
            </button>
          )}

          <p className={style.lb_count} aria-live="polite">
            {openIndex + 1} / {total}
          </p>
        </div>
      )}
    </section>
  );
};
