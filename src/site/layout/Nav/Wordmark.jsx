import { useSite } from '../../../context/SiteProvider';

export default function Wordmark({ className = '' }) {
  const { content, t } = useSite();
  return (
    <span className={`wordmark ${className}`}>
      <span className="wordmark__main">{t(content.brand)}</span>
      <span className="wordmark__sub">{t(['इवेंट्स · काशी', 'Events · Kashi'])}</span>
    </span>
  );
}
