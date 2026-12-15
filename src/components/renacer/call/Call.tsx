import style from "./style.module.css";

export const RenacerCall = () => {
  return (
    <section className={style.call_section}>
      <div className={style.call_container}>
        <div className={style.call_head}>
          <p className={style.call_eyebrow}>Dios nos llama</p>
          <h2 className={style.call_title}>
            Se puede tener <span className={style.call_accent}>paz</span> en medio de la tormenta.
          </h2>
          <p className={style.call_ref}>San Pablo · 1 Tesalonicenses 5, 16</p>
        </div>

        <div className={style.call_body}>
          <p>
            Dios nos llama a estar alegres en todo momento, tal como nos lo dice San Pablo en la Primera Carta a los Tesalonicenses 5, 16, pero viendo la realidad de la vida, llena de dolores, enfermedades, injusticias, abusos, traiciones, podríamos pensar que esto no es posible; que ese deseo de Dios de que estemos siempre alegres es una utopía.
          </p>
          <p>
            Sin embargo, para Dios no hay <strong>NADA</strong> imposible, y hemos podido comprobar mediante los retiros Renacer que sí se puede ser alegre a pesar de las pruebas: que se puede tener <strong>PAZ</strong> en medio de la tormenta.
          </p>
        </div>
      </div>
    </section>
  );
};
