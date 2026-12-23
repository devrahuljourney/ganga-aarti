import { useRef } from 'react';
import { gsap, useGSAP } from '../../../lib/gsap';
import { useSite } from '../../../context/SiteProvider';
import SplitText from '../../components/SplitText/SplitText';
import TransitionLink from '../../components/TransitionLink/TransitionLink';
import MediaFrame from '../../components/MediaFrame/MediaFrame';
import AlpanaDivider from '../../art/AlpanaDivider';
import './PageHeader.css';

export default function PageHeader({ label, title, sub, image, crumbs = [], children }) {
  const { content, t, ready } = useSite();
  const ref = useRef(null);

  useGSAP(
    () => {
      if (!ready) return;
      const q = gsap.utils.selector(ref);
      gsap.from(q('.ph__fade'), { y: 24, opacity: 0, duration: 1.2, ease: 'power3.out', stagger: 0.1, delay: 0.5 });
      if (image) {
        gsap.from(q('.ph__bg'), { scale: 1.18, duration: 2.6, ease: 'power3.out' });
        gsap.to(q('.ph__bg'), { yPercent: 18, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true } });
      }
    },
    { scope: ref, dependencies: [ready] }
  );

  return (
    <section ref={ref} className={`ph theme-dark ${image ? 'ph--image' : ''}`}>
      {image && (
        <div className="ph__media">
          <div className="ph__bg">
            <MediaFrame src={image} eager />
          </div>
        </div>
      )}
      <div className="ph__inner container">
        <nav className="ph__crumbs ph__fade" aria-label="Breadcrumb">
          <TransitionLink to="/">{t(content.ui.home)}</TransitionLink>
          {crumbs.map(crumb => (
            <span key={crumb.to || crumb.label}>
              <i>/</i>
              {crumb.to ? <TransitionLink to={crumb.to}>{crumb.label}</TransitionLink> : crumb.label}
            </span>
          ))}
        </nav>
        {label && <span className="label label--center ph__fade">{label}</span>}
        <SplitText as="h1" className="display-1 ph__title" text={title} play={ready} delay={0.35} />
        {sub && <p className="lead ph__sub ph__fade">{sub}</p>}
        {children}
        <AlpanaDivider className="ph__alpana" />
      </div>
    </section>
  );
}
