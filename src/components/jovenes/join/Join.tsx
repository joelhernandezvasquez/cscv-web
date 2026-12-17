import { YOUTH_SOCIALS } from "@/constants/jovenes";
import style from "./style.module.css";

export const YouthJoin = () => {
  return (
    <section id="join" className={style.join_section}>
      <div className={style.join_inner}>
        <h2 className={style.join_title}>Come through</h2>

        <div className={style.join_grid}>
          <div className={style.join_card}>
            <p className={style.join_label}>When</p>
            <p className={style.join_main}>Every other Friday, 7:00 PM</p>
            <p className={style.join_note}>Young Flock and Chosen take turns. Check our socials for this week&apos;s group.</p>
          </div>

          <div className={style.join_card}>
            <p className={style.join_label}>Where</p>
            <p className={style.join_main}>
              <a
                href="https://maps.google.com/?q=207+Hendrix+Street,+Brooklyn,+NY+11207"
                target="_blank"
                rel="noopener"
              >
                207 Hendrix Street<br/>Brooklyn, NY 11207
              </a>
            </p>
            <p className={style.join_note}>Comunidad Siervos de Cristo Vivo</p>
          </div>

          <div className={style.join_card}>
            <p className={`${style.join_label} ${style.join_label_train}`}>Getting here</p>
            <div className={style.join_train}>
              <span className={style.join_train_badge} role="img" aria-label="J train">J</span>
              <p>Take the J train to Van Siclen Av, then walk to Hendrix Street.</p>
            </div>
          </div>

          <div className={style.join_card}>
            <p className={style.join_label}>Questions? Reach out</p>
            <p className={style.join_main}>
              Jose Gonzalez<br/>
              <a href="tel:+13478921974">+1 (347) 892-1974</a>
            </p>
          </div>
        </div>

        <div className={style.join_social}>
          <div>
            <p className={style.join_social_title}>Follow @cscvbkynya</p>
            <p className={style.join_social_text}>We post which group meets each Friday.</p>
          </div>
          <div className={style.join_social_links}>
            {YOUTH_SOCIALS.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noopener">
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
