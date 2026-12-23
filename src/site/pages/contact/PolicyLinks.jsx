import { useSite } from '../../../context/SiteProvider';
import TransitionLink from '../../components/TransitionLink/TransitionLink';
import Icon from '../../components/Icon/Icon';

export default function PolicyLinks({ exclude }) {
  const { content, t } = useSite();

  return (
    <section className="plinks section--tight theme-light">
      <div className="plinks__row container">
        <span className="label">{t(content.footer.policies)}</span>
        {content.policies
          .filter(item => item.slug !== exclude)
          .map(item => (
            <TransitionLink key={item.slug} to={`/policies/${item.slug}`} className="text-link">
              {t(item.title)}
              <Icon name="arrow" />
            </TransitionLink>
          ))}
      </div>
    </section>
  );
}
