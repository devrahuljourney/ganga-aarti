import { useRef } from 'react';
import { gsap, useGSAP } from '../../../lib/gsap';
import { useSite } from '../../../context/SiteProvider';
import { telLink, whatsappLink } from '../../../lib/whatsapp';
import SplitText from '../../components/SplitText/SplitText';
import Reveal from '../../components/Reveal/Reveal';
import TransitionLink from '../../components/TransitionLink/TransitionLink';
import MediaFrame from '../../components/MediaFrame/MediaFrame';
import Icon from '../../components/Icon/Icon';
import './ClosingCta.css';

export default function ClosingCta({ media = '/media/street.mp4', poster = '/media/street-line.jpg', occasion }) {
  const { content, t } = useSite();
  const { cta, ui, contact } = content;
  const ref = useRef(null);

  useGSAP(
    () => {
      gsap.fromTo(ref.current.querySelector('.cta__bg'), { yPercent: -12, scale: 1.1 }, { yPercent: 12, scale: 1, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} className="cta theme-dark">
      <div className="cta__media">
        <div className="cta__bg">
          <MediaFrame src={media} poster={poster} />
        </div>
      </div>
      <div className="cta__inner container">
        <Reveal as="span" className="label label--center">
          {t(cta.label)}
        </Reveal>
        <SplitText as="h2" className="display-1" text={t(cta.title)} />
        <Reveal as="p" className="lead">
          {t(cta.sub)}
        </Reveal>
        <Reveal className="cta__actions" stagger={0.08}>
          <TransitionLink to={occasion ? `/contact?occasion=${occasion}` : '/contact'} className="btn btn--primary">
            {t(ui.book)}
            <Icon name="arrow" />
          </TransitionLink>
          <a href={telLink(contact.phone)} className="btn btn--ghost">
            <Icon name="phone" />
            {t(ui.call)}
          </a>
          <a href={whatsappLink(contact)} target="_blank" rel="noreferrer" className="btn btn--ghost">
            <Icon name="whatsapp" />
            {t(ui.whatsapp)}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
