import { useSite } from '../../../context/SiteProvider';
import TransitionLink from '../../components/TransitionLink/TransitionLink';
import Icon from '../../components/Icon/Icon';

export default function TeamCard({ item }) {
  const { content, t } = useSite();
  const pandits = t(content.enquiry.fields.pandits);

  return (
    <article className={`tcard ${item.featured ? 'is-featured' : ''}`}>
      {item.featured && <span className="tcard__tag">{t(['सबसे अधिक चुनी गई', 'Most chosen'])}</span>}
      <div className="tcard__head">
        <span className="tcard__size">{item.size}</span>
        <div>
          <span className="tcard__unit">{pandits}</span>
          <h3 className="tcard__name">{t(item.name)}</h3>
        </div>
      </div>
      <p className="tcard__fit">{t(item.fit)}</p>
      <ul className="tcard__list">
        {(item.includes || []).map((line, i) => (
          <li key={i}>
            <Icon name="check" size={15} />
            {t(line)}
          </li>
        ))}
      </ul>
      <TransitionLink to={`/contact?team=${item.size}`} className={`btn ${item.featured ? 'btn--primary' : 'btn--ghost'} btn--block`}>
        {t(content.ui.book)}
      </TransitionLink>
    </article>
  );
}
