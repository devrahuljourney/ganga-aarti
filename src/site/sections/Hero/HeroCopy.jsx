import { useSite } from '../../../context/SiteProvider';
import SplitWords from '../../components/SplitWords/SplitWords';
import Magnetic from '../../components/Magnetic/Magnetic';
import Icon from '../../components/Icon/Icon';

export default function HeroCopy({ onBook }) {
  const { t, content } = useSite();
  const phone = content.contact.phone.replace(/\s/g, '');
  return (
    <div className="hero__copy">
      <span className="eyebrow">{t(content.hero.eyebrow)}</span>
      <h1 className="hero__title">
        <SplitWords className="hero__title-a gold-text" text={t(content.hero.title)} reveal="none" />
        <SplitWords className="hero__title-b" text={t(content.hero.title2)} reveal="none" />
      </h1>
      <p className="hero__sub">{t(content.hero.sub)}</p>
      <div className="hero__actions">
        <Magnetic>
          <button className="btn btn--fire" onClick={onBook}>
            {t(content.ui.plan)}
            <Icon name="arrow" />
          </button>
        </Magnetic>
        <Magnetic>
          <a className="btn btn--ghost" href={`tel:${phone}`}>
            <Icon name="phone" size={16} />
            {t(content.ui.call)}
          </a>
        </Magnetic>
      </div>
    </div>
  );
}
