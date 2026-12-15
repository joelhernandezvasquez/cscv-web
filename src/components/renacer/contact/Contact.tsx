import style from "./style.module.css";

export const RenacerContact = () => {
  return (
    <section id="contacto" className={style.contact_section}>
      <div className={style.contact_container}>
        <div className={style.contact_panel}>
          <div>
            <h2 className={style.contact_title}>
              Ven y <span className={style.contact_accent}>renace</span>.
            </h2>
            <p className={style.contact_text}>
              Comunícate con nosotros para conocer la fecha del próximo retiro e inscribirte.
            </p>
          </div>

          <div className={style.contact_links}>
            <a className={style.contact_link} href="tel:7186471017">
              <span>(718) 647-1017</span>
              <span aria-hidden="true">→</span>
            </a>
            <a className={style.contact_link} href="mailto:cscvbrooklyn@gmail.com">
              <span>cscvbrooklyn@gmail.com</span>
              <span aria-hidden="true">→</span>
            </a>
            <p className={style.contact_address}>207 Hendrix Street, Brooklyn, NY 11207</p>
          </div>
        </div>
      </div>
    </section>
  );
};
