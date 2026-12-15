import { heroFont } from '@/config/font.plugin';
import { RenacerHero } from '@/components/renacer/hero/Hero';
import { RenacerCall } from '@/components/renacer/call/Call';
import { RenacerHealing } from '@/components/renacer/healing/Healing';
import { RenacerGallery } from '@/components/renacer/gallery/Gallery';
import { RenacerEncounter } from '@/components/renacer/encounter/Encounter';
import { RenacerFoundation } from '@/components/renacer/foundation/Foundation';
import { RenacerContact } from '@/components/renacer/contact/Contact';
import { EventList } from '@/components/ui/events-list/EventList';
import style from './style.module.css';

const RetirosRenacer = () => {
  return (
    <main className={`${heroFont.className} ${style.renacer_page}`}>
      <RenacerHero/>
      <RenacerCall/>
      <RenacerHealing/>
      <RenacerGallery/>
      <RenacerEncounter/>
      <RenacerFoundation/>
      <EventList/>
      <RenacerContact/>
    </main>
  );
};

export default RetirosRenacer;
