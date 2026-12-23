import { useSite } from '../../../context/SiteProvider';
import RevealImage from '../../components/RevealImage/RevealImage';
import Reveal from '../../components/Reveal/Reveal';
import SplitText from '../../components/SplitText/SplitText';
import TransitionLink from '../../components/TransitionLink/TransitionLink';
import Icon from '../../components/Icon/Icon';
import LineIcon from '../../art/LineIcon';

export default function CeremonyFeatureRow({ item, index }) {
  const { content, t } = useSite();
  const flip = index % 2 === 1;

  return (
    <article className={`cfrow ${flip ? 'is-flip' : ''}`}>
      <TransitionLink to={`/ceremonies/${item.slug}`} className="cfrow__media" aria-label={t(item.name)}>
        <RevealImage src={item.image} alt={t(item.name)} from={flip ? 'right' : 'left'} />
      </TransitionLink>
      <div className="cfrow__text">
        <div className="cfrow__top">
          <span className="cfrow__n">{String(index + 1).padStart(2, '0')}</span>
          <LineIcon name={item.icon} size={40} />
        </div>
        <SplitText as="h2" className="display-2" text={t(item.name)} />
        <Reveal as="p" className="lead">
          {t(item.short)}
        </Reveal>
        <Reveal className="cfrow__meta">
          <span>
            <em>{t(['अवधि', 'Duration'])}</em>
            {t(item.duration)}
          </span>
          <span>
            <em>{t(['टीम', 'Team'])}</em>
            {t(item.team)}
          </span>
        </Reveal>
        <Reveal>
          <TransitionLink to={`/ceremonies/${item.slug}`} className="text-link">
            {t(content.ui.readMore)}
            <Icon name="arrow" />
          </TransitionLink>
        </Reveal>
      </div>
    </article>
  );
}
