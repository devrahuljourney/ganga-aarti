import { useSite } from '../../../context/SiteProvider';
import { scroller } from '../../../lib/scroller';
import Icon from '../../components/Icon/Icon';
import './MobileBar.css';

export default function MobileBar() {
  const { t, content, ready } = useSite();
  return (
    <div className={`mobile-bar ${ready ? 'is-ready' : ''}`}>
      <a className="btn btn--ghost" href={`tel:${content.contact.phone.replace(/\s/g, '')}`}>
        <Icon name="phone" size={16} />
        {t(content.ui.call)}
      </a>
      <button className="btn btn--fire" onClick={() => scroller.to('#enquiry')}>
        {t(content.ui.plan)}
      </button>
    </div>
  );
}
