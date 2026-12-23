import { useSite } from '../../../context/SiteProvider';
import SplitWords from '../../components/SplitWords/SplitWords';

export default function HeroPromise() {
  const { t, content } = useSite();
  return (
    <h2 className="hero-promise">
      <SplitWords className="hero-promise__left" text={t(content.promise.left)} reveal="none" />
      <SplitWords className="hero-promise__right gold-text" text={t(content.promise.right)} reveal="none" />
    </h2>
  );
}
