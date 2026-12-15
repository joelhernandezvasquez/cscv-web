import { RENACER_PHOTOS } from "@/constants/renacer";
import { GalleryViewer } from "./GalleryViewer";
import style from "./style.module.css";

export const RenacerGallery = () => {
  return (
    <section className={style.gallery_section}>
      <div className={style.gallery_container}>
        <GalleryViewer photos={RENACER_PHOTOS}/>
      </div>
    </section>
  );
};
