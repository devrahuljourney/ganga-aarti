import { useLocation } from 'react-router-dom';
import { useSite } from '../../../context/SiteProvider';
import { telLink } from '../../../lib/whatsapp';
import TransitionLink from '../../components/TransitionLink/TransitionLink';
import Icon from '../../components/Icon/Icon';
import './MobileBar.css';

export default function MobileBar() {
  const { content, t, ready } = useSite();
  const { pathname } = useLocation();
  if (!ready || pathname === '/contact') return null;

  return (
    <div className="mbar">
      <a className="mbar__call" href={telLink(content.contact.phone)}>
        <Icon name="phone" />
        {t(content.ui.call)}
      </a>
      <TransitionLink className="mbar__book" to="/contact">
        {t(content.ui.book)}
        <Icon name="arrow" />
      </TransitionLink>
    </div>
  );
}
