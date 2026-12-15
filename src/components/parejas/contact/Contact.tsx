import style from "./style.module.css";

export const ParejasContact = () => {
  return (
    <section id="contacto" className={style.contact_section}>
      <div className={style.contact_container}>
        <div className={style.contact_panel}>
          <svg
            className={style.contact_rings}
            width="520"
            height="300"
            viewBox="0 0 520 300"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="190" cy="150" r="130" stroke="#4a4340" strokeWidth="2"/>
            <circle cx="330" cy="150" r="130" stroke="#4a4340" strokeWidth="2"/>
          </svg>

          <h2 className={style.contact_title}>
            Vengan y <span className={style.contact_accent}>renueven</span> su amor.
          </h2>
          <p className={style.contact_text}>
            Escríbannos o llámennos para conocer la fecha del próximo encuentro o retiro de parejas.
          </p>

          <div className={style.contact_actions}>
            <a className={style.contact_primary} href="tel:7186471017">(718) 647-1017</a>
            <a className={style.contact_secondary} href="mailto:cscvbrooklyn@gmail.com">cscvbrooklyn@gmail.com</a>
          </div>

          <p className={style.contact_address}>207 Hendrix Street, Brooklyn, NY 11207</p>
        </div>
      </div>
    </section>
  );
};
