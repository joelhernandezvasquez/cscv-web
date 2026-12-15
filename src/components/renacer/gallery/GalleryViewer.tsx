'use client';
/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import type { RenacerGender, RenacerPhoto } from "@/constants/renacer";
import style from "./style.module.css";

interface Props {
  photos: RenacerPhoto[];
}

const GENDERS: { value: RenacerGender; label: string }[] = [
  { value: 'mujeres', label: 'Mujeres' },
  { value: 'hombres', label: 'Hombres' },
];

const STAGES: { value: 1 | 2; label: string }[] = [
  { value: 1, label: 'Renacer 1' },
  { value: 2, label: 'Renacer 2' },
];

export const GalleryViewer = ({ photos }: Props) => {
  const [gender, setGender] = useState<RenacerGender>('mujeres');
  const [stage, setStage] = useState<1 | 2>(1);

  const selectedIndex = Math.max(0, photos.findIndex(p => p.gender === gender && p.stage === stage));
  const selected = photos[selectedIndex];

  if (!selected) return null;

  return (
    <>
      <div className={style.gallery_head}>
        <div>
          <p className={style.gallery_eyebrow}>Vive el Renacer</p>
          <h2 className={style.gallery_title}>Renacer 1 y 2</h2>
        </div>

        <div className={style.gallery_switches}>
          <div className={style.gallery_switch} role="group" aria-label="Retiro de">
            {GENDERS.map(option => (
              <button
                key={option.value}
                type="button"
                className={`${style.gallery_switch_button} ${gender === option.value ? style.gallery_switch_active : ''}`}
                aria-pressed={gender === option.value}
                onClick={() => setGender(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
          <div className={style.gallery_switch} role="group" aria-label="Etapa">
            {STAGES.map(option => (
              <button
                key={option.value}
                type="button"
                className={`${style.gallery_switch_button} ${stage === option.value ? style.gallery_switch_active : ''}`}
                aria-pressed={stage === option.value}
                onClick={() => setStage(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={style.gallery_stage} aria-live="polite">
        <img
          className={style.gallery_stage_image}
          src={selected.src}
          alt={selected.label}
          loading="lazy"
        />
        <div className={style.gallery_stage_caption}>
          <span className={style.gallery_stage_label}>{selected.label}</span>
          <span className={style.gallery_stage_count}>{selectedIndex + 1} / {photos.length}</span>
        </div>
      </div>

      <ul className={style.gallery_thumbs}>
        {photos.map((photo, index) => {
          const isSelected = index === selectedIndex;
          return (
            <li key={photo.src}>
              <button
                type="button"
                className={`${style.gallery_thumb} ${isSelected ? style.gallery_thumb_active : ''}`}
                aria-pressed={isSelected}
                onClick={() => { setGender(photo.gender); setStage(photo.stage); }}
              >
                <img
                  className={style.gallery_thumb_image}
                  src={photo.src}
                  alt={photo.label}
                  loading="lazy"
                />
                <span className={style.gallery_thumb_label}>{photo.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
};
