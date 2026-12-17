import { youthFont } from '@/config/font.plugin';
import { YouthHero } from '@/components/jovenes/hero/Hero';
import { YouthIntro } from '@/components/jovenes/intro/Intro';
import { YouthGroups } from '@/components/jovenes/groups/Groups';
import { YouthGallery } from '@/components/jovenes/gallery/Gallery';
import { YouthVideos } from '@/components/jovenes/videos/Videos';
import { YOUTH_GALLERY, YOUTH_VIDEOS } from '@/constants/jovenes';
import { YouthAbout } from '@/components/jovenes/about/About';
import { YouthJoin } from '@/components/jovenes/join/Join';
import { YouthWelcome } from '@/components/jovenes/welcome/Welcome';
import style from './style.module.css';

const MinisterioDeJovenes = () => {
  return (
    <main lang="en" className={`${youthFont.className} ${style.youth_page}`}>
      <YouthHero/>
      <YouthIntro/>
      <YouthGroups/>
      <YouthGallery photos={YOUTH_GALLERY}/>
      <YouthVideos videos={YOUTH_VIDEOS}/>
      <YouthAbout/>
      <YouthJoin/>
      <YouthWelcome/>
    </main>
  );
};

export default MinisterioDeJovenes;
