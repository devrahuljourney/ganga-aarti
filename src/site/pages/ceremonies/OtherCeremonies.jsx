import { useSite } from '../../../context/SiteProvider';
import SectionHead from '../../components/SectionHead/SectionHead';
import RevealImage from '../../components/RevealImage/RevealImage';
import TransitionLink from '../../components/TransitionLink/TransitionLink';
import Icon from '../../components/Icon/Icon';

export default function OtherCeremonies({ current }) {
  const { content, t } = useSite();
  const items = content.ceremonies.items.filter(item => item.slug !== current).slice(0, 3);

  return (
    <section className="cer-others section theme-light">
      <div className="container">
        <SectionHead label={t(['और अनुष्ठान', 'More ceremonies'])} title={t(content.ceremonies.title)} size="display-3" />
        <div className="cer-others__grid">
          {items.map(item => (
            <TransitionLink key={item.slug} to={`/ceremonies/${item.slug}`} className="cer-other">
              <RevealImage src={item.image} alt={t(item.name)} />
              <h3>
                {t(item.name)}
                <Icon name="arrow" size={20} />
              </h3>
              <p className="muted">{t(item.short)}</p>
            </TransitionLink>
          ))}
        </div>
      </div>
    </section>
  );
}
