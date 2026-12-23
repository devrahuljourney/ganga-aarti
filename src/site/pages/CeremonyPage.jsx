import { useParams } from 'react-router-dom';
import { useSite } from '../../context/SiteProvider';
import { usePageTitle } from '../../hooks/usePageTitle';
import PageHeader from '../layout/PageHeader/PageHeader';
import TransitionLink from '../components/TransitionLink/TransitionLink';
import Icon from '../components/Icon/Icon';
import CeremonyIntro from './ceremonies/CeremonyIntro';
import CeremonyGallery from './ceremonies/CeremonyGallery';
import OtherCeremonies from './ceremonies/OtherCeremonies';
import ClosingCta from '../sections/ClosingCta/ClosingCta';
import NotFoundPage from './NotFoundPage';
import './ceremonies/Ceremonies.css';

export default function CeremonyPage() {
  const { slug } = useParams();
  const { content, t } = useSite();
  const item = content.ceremonies.items.find(entry => entry.slug === slug);
  usePageTitle(item ? t(item.name) : '');
  if (!item) return <NotFoundPage />;

  return (
    <>
      <PageHeader label={t(content.ceremonies.label)} title={t(item.name)} sub={t(item.short)} image={item.image} crumbs={[{ to: '/ceremonies', label: t(content.ceremonies.label) }, { label: t(item.name) }]}>
        <TransitionLink to={`/contact?occasion=${item.slug}`} className="btn btn--primary">
          {t(content.ui.book)}
          <Icon name="arrow" />
        </TransitionLink>
      </PageHeader>
      <CeremonyIntro item={item} />
      <CeremonyGallery slug={item.slug} />
      <OtherCeremonies current={item.slug} />
      <ClosingCta occasion={item.slug} />
    </>
  );
}
