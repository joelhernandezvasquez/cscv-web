import style from "./style.module.css";

export const FundadoresHero = () => {
  return (
    <section className={style.hero_section}>
      <div className={style.hero_container}>
        <div className={style.hero_kicker}>
          <span className={style.hero_kicker_bar} aria-hidden="true" />
          Quienes Somos
        </div>
        <h1 className={style.hero_title}>Nuestros Fundadores</h1>
        <p className={style.hero_subtitle}>Comunidad Siervos de Cristo Vivo</p>
      </div>
    </section>
  );
};
