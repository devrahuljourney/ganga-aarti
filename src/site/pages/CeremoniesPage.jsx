import { useSite } from '../../context/SiteProvider';
import { usePageTitle } from '../../hooks/usePageTitle';
import PageHeader from '../layout/PageHeader/PageHeader';
import GangaLine from '../art/GangaLine';
import CeremonyFeatureRow from './ceremonies/CeremonyFeatureRow';
import Process from '../sections/Process/Process';
import ClosingCta from '../sections/ClosingCta/ClosingCta';
import './ceremonies/Ceremonies.css';

export default function CeremoniesPage() {
  const { content, t } = useSite();
  const { ceremonies } = content;
  usePageTitle(t(ceremonies.label));

  return (
    <>
      <PageHeader label={t(ceremonies.label)} title={t(ceremonies.title)} sub={t(ceremonies.sub)} crumbs={[{ label: t(ceremonies.label) }]} />
      <section className="cer-list section theme-light">
        <GangaLine from="left" to="right" />
        <div className="container">
          {ceremonies.items.map((item, i) => (
            <CeremonyFeatureRow key={item.slug} item={item} index={i} />
          ))}
        </div>
      </section>
      <Process />
      <ClosingCta />
    </>
  );
}
