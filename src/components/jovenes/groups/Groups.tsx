/* eslint-disable @next/next/no-img-element */
import { YOUTH_GROUPS } from "@/constants/jovenes";
import style from "./style.module.css";

export const YouthGroups = () => {
  return (
    <>
      <section id="groups" className={style.groups_section}>
        {YOUTH_GROUPS.map((group) => {
          const isFlock = group.id === 'young-flock';
          return (
            <article
              key={group.id}
              className={`${style.group_card} ${isFlock ? style.group_flock : style.group_chosen}`}
            >
              <div className={style.group_top}>
                <div className={style.group_age}>
                  {group.age}
                  <small>{group.ageNote}</small>
                </div>
                <div className={style.group_logo}>
                  <img src={group.logo} alt={group.logoAlt} />
                </div>
              </div>

              <h3 className={style.group_name}>
                {group.name}
                <span>{group.subtitle}</span>
              </h3>
              <p className={style.group_text}>{group.description}</p>

              <ul className={style.group_tags}>
                {group.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>

              <p className={style.group_footnote}>{group.footnote}</p>
            </article>
          );
        })}
      </section>

      <p className={style.groups_strip}>
        Chosen members help lead Young Flock, mentoring teens as they grow into the next stage.
      </p>
    </>
  );
};
