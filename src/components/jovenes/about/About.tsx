import style from "./style.module.css";

export const YouthAbout = () => {
  return (
    <section className={style.about_section}>
      <div className={style.about_inner}>
        <div>
          <h2 className={style.about_title}>Who we are</h2>
          <p className={style.about_text}>
            Comunidad Siervos de Cristo Vivo (CSCV) is a Catholic lay community rooted in prayer and evangelization, serving families in Brooklyn from our home at 207 Hendrix Street. Our life together grew out of the spiritual renewal inspired by Fr. Emiliano Tardif.
          </p>
          <p className={style.about_text}>
            We stand on two pillars: contemplative prayer before the Blessed Sacrament, and an active, joyful sharing of the Gospel. CSCV Brooklyn is a spiritual home for every stage of life, with ministries for prayer groups, couples, evangelization formation, and our Youth and Young Adult Program.
          </p>
          <h3 className={style.about_subtitle}>Our mission</h3>
          <p className={style.about_text_mission}>
            To help every member grow into a deep, personal transformation in Christ, and to carry His love outward through prayer, formation, and evangelization, glorifying God, building up the community, and sharing His love with our neighbors in Brooklyn and beyond.
          </p>
        </div>

        <aside className={style.about_quote}>
          <svg width="44" height="34" viewBox="0 0 44 34" aria-hidden="true">
            <path d="M2 32V20C2 10 7 4 17 2l1.5 4C12.5 8 10 12 10 17h8v15H2Zm24 0V20c0-10 5-16 15-18l1.5 4C36.5 8 34 12 34 17h8v15H26Z" fill="#C4153F"/>
          </svg>
          <blockquote className={style.about_quote_text}>“Without me you can do nothing.”</blockquote>
          <p className={style.about_quote_ref}>John 15:5</p>
          <p className={style.about_quote_note}>
            A heart transformed in silence before Christ becomes a heart sent out to proclaim Him.
          </p>
        </aside>
      </div>
    </section>
  );
};
