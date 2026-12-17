/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import style from "./style.module.css";

export const YouthHero = () => {
  return (
    <section className={style.hero_section}>
      <div className={style.hero_inner}>
        <div className={style.hero_copy}>
          <nav className={style.hero_crumbs} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">·</span>
            <span>Ministries</span>
            <span aria-hidden="true">·</span>
            <span className={style.hero_crumb_current} aria-current="page">Youth</span>
          </nav>

          <p className={style.hero_kicker}>
            <span className={style.hero_dot}></span>
            Youth &amp; Young Adult Program
          </p>

          <h1 className={style.hero_title}>
            Every other Friday.
            <span className={style.hero_title_accent}>7 PM. Pull up.</span>
          </h1>

          <p className={style.hero_lede}>
            Real friendships and a faith you actually live. Games, trivia, prayer, and honest conversation at 207 Hendrix Street.
          </p>

          <div className={style.hero_actions}>
            <a className={style.hero_primary} href="#groups">
              Find your group
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a className={style.hero_secondary} href="#join">How to get here</a>
          </div>
        </div>

        <div className={style.board} aria-hidden="true">
          <div className={`${style.sticker} ${style.s_flock}`}>
            <img src="/images/jovenes/young-flock.webp" alt="" />
          </div>
          <div className={`${style.sticker} ${style.s_chosen}`}>
            <img src="/images/jovenes/chosen.webp" alt="" />
          </div>
          <div className={`${style.sticker} ${style.s_date}`}>
            <b>FRI</b>
            <span>7:00 PM</span>
          </div>
        </div>
      </div>
    </section>
  );
};
