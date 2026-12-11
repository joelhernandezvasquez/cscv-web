import style from "./style.module.css";

export const EscuelaContact = () => {
  return (
    <section id="contacto" className={style.contact_section}>
      <div className={style.contact_grid}>
        <div>
          <h2 className={style.contact_title}>Ven y ve. Comienza tu formación.</h2>
          <p className={style.contact_text}>
            Comunícate con nosotros para conocer la fecha del próximo curso e inscribirte.
          </p>
        </div>

        <div className={style.contact_links}>
          <a className={style.contact_phone} href="tel:7186471017">
            <span>(718) 647-1017</span>
            <span aria-hidden="true">→</span>
          </a>
          <a className={style.contact_email} href="mailto:cscvbrooklyn@gmail.com">
            <span>cscvbrooklyn@gmail.com</span>
            <span aria-hidden="true">→</span>
          </a>
          <p className={style.contact_address}>207 Hendrix Street, Brooklyn, NY 11207</p>
        </div>
      </div>
    </section>
  );
};
