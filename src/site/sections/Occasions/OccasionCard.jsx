import { useSite } from '../../../context/SiteProvider';
import MediaFrame from '../../components/MediaFrame/MediaFrame';
import Icon from '../../components/Icon/Icon';

export default function OccasionCard({ item, index, active, onActivate, onAsk, askLabel }) {
  const { t } = useSite();
  const hover = () => window.matchMedia('(hover: hover)').matches && onActivate();
  return (
    <article className={`occasion ${active ? 'is-active' : ''}`} onPointerEnter={hover} onClick={onActivate} data-cursor>
      <MediaFrame className="occasion__image" src={item.image} alt={t(item.name)} />
      {item.video && active && <MediaFrame className="occasion__video" src={item.video} />}
      <div className="occasion__shade" />
      <span className="occasion__index">0{index + 1}</span>
      <div className="occasion__body">
        <h3 className="occasion__name">{t(item.name)}</h3>
        <div className="occasion__more">
          <p>{t(item.line)}</p>
          <button
            className="occasion__ask"
            onClick={event => {
              event.stopPropagation();
              onAsk();
            }}
            tabIndex={active ? 0 : -1}
          >
            {askLabel}
            <Icon name="arrow" size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}
