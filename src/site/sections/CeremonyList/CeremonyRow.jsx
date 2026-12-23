import { useSite } from '../../../context/SiteProvider';
import TransitionLink from '../../components/TransitionLink/TransitionLink';
import Icon from '../../components/Icon/Icon';

export default function CeremonyRow({ item, index, active, dimmed, onEnter }) {
  const { t } = useSite();

  return (
    <TransitionLink to={`/ceremonies/${item.slug}`} className={`crow ${active ? 'is-active' : ''} ${dimmed ? 'is-dimmed' : ''}`} onMouseEnter={onEnter} onFocus={onEnter}>
      <span className="crow__rule" />
      <span className="crow__n">{String(index + 1).padStart(2, '0')}</span>
      <span className="crow__thumb">
        <img src={item.image} alt="" loading="lazy" />
      </span>
      <span className="crow__name display-3">{t(item.name)}</span>
      <span className="crow__short">{t(item.short)}</span>
      <span className="crow__go">
        <Icon name="arrow" size={20} />
      </span>
    </TransitionLink>
  );
}
