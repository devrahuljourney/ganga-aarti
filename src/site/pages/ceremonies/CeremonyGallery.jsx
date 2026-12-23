import { useSite } from '../../../context/SiteProvider';
import SectionHead from '../../components/SectionHead/SectionHead';
import RevealImage from '../../components/RevealImage/RevealImage';
import TransitionLink from '../../components/TransitionLink/TransitionLink';
import Icon from '../../components/Icon/Icon';

export default function CeremonyGallery({ slug }) {
  const { content, t } = useSite();
  const items = content.gallery.items.filter(item => item.category === slug).slice(0, 3);
  if (!items.length) return null;

  return (
    <section className="cer-gallery section theme-dark">
      <div className="container">
        <SectionHead
          label={t(content.gallery.label)}
          title={t(content.gallery.title)}
          aside={
            <TransitionLink to={`/gallery?category=${slug}`} className="text-link">
              {t(content.ui.viewAll)}
              <Icon name="arrow" />
            </TransitionLink>
          }
        />
        <div className="cer-gallery__grid">
          {items.map((item, i) => (
            <figure key={i}>
              <RevealImage src={item.src} poster={item.poster} alt={t(item.caption)} />
              <figcaption>{t(item.caption)}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
