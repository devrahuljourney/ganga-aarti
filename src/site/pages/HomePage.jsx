import { usePageTitle } from '../../hooks/usePageTitle';
import Hero from '../sections/Hero/Hero';
import Premise from '../sections/Premise/Premise';
import Stats from '../sections/Stats/Stats';
import CeremonyList from '../sections/CeremonyList/CeremonyList';
import Process from '../sections/Process/Process';
import AartiRite from '../sections/AartiRite/AartiRite';
import TeamFeature from '../sections/TeamFeature/TeamFeature';
import TeamSizes from '../sections/TeamSizes/TeamSizes';
import GalleryStrip from '../sections/GalleryStrip/GalleryStrip';
import Testimonials from '../sections/Testimonials/Testimonials';
import Cities from '../sections/Cities/Cities';
import Faq from '../sections/Faq/Faq';
import ClosingCta from '../sections/ClosingCta/ClosingCta';

export default function HomePage() {
  usePageTitle();

  return (
    <>
      <Hero />
      <Premise />
      <Stats />
      <CeremonyList />
      <Process />
      <AartiRite />
      <TeamFeature />
      <TeamSizes />
      <GalleryStrip />
      <Testimonials />
      <Cities />
      <Faq />
      <ClosingCta />
    </>
  );
}
