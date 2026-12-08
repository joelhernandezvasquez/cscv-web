import { heroFont } from '@/config/font.plugin';
import { CarismaHero } from '@/components/carisma/hero/Hero';
import { CarismaContemplation } from '@/components/carisma/contemplation/Contemplation';
import { CarismaEvangelization } from '@/components/carisma/evangelization/Evangelization';
import { CarismaTransformation } from '@/components/carisma/transformation/Transformation';
import { CarismaCta } from '@/components/carisma/cta/Cta';
import { CarismaChapterTabs } from '@/components/carisma/chapter-tabs/ChapterTabs';
import style from './style.module.css';

const CarismaYVocacion = () => {
  return (
    <main className={`${heroFont.className} ${style.carisma_page}`}>
      <CarismaHero/>
      <CarismaChapterTabs
        panels={{
          contemplacion: <CarismaContemplation/>,
          evangelizacion: <CarismaEvangelization/>,
          transformacion: <CarismaTransformation/>,
        }}
      />
      <CarismaCta/>
    </main>
  );
};

export default CarismaYVocacion;
