import Link from "next/link";
import style from "./style.module.css";

export const CarismaHero = () => {
  return (
    <section className={style.hero_section}>
      <div className={style.hero_container}>
        <nav className={style.hero_crumbs} aria-label="Ruta de navegación">
          <Link href="/">Inicio</Link>
          <span aria-hidden="true">·</span>
          <span>Quienes Somos</span>
          <span aria-hidden="true">·</span>
          <span className={style.hero_crumb_current} aria-current="page">Carisma y Vocación</span>
        </nav>

        <h1 className={style.hero_title}>Las Tres Vocaciones</h1>
        <p className={style.hero_subtitle}>Comunidad Siervos de Cristo Vivo</p>
      </div>
    </section>
  );
};
