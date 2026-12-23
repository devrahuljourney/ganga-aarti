import { useRef } from 'react';
import { gsap, useGSAP } from '../../../lib/gsap';
import { useSite } from '../../../context/SiteProvider';
import FooterContact from './FooterContact';
import './Footer.css';

export default function Footer() {
  const { t, content } = useSite();
  const ref = useRef(null);
  const words = t(content.footer.blessing).split(/\s+/);

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref);
      gsap.fromTo(
        q('.footer__word'),
        { color: 'rgba(239,229,216,0.06)', textShadow: '0 0 0px rgba(255,140,40,0)', yPercent: 30 },
        { color: '#f3c467', textShadow: '0 0 60px rgba(255,140,40,0.55)', yPercent: 0, stagger: 0.25, ease: 'none', scrollTrigger: { trigger: q('.footer__blessing')[0], start: 'top 95%', end: 'bottom 75%', scrub: true } }
      );
    },
    { scope: ref, dependencies: [words.join(' ')], revertOnUpdate: true }
  );

  return (
    <footer ref={ref} className="footer">
      <p className="footer__blessing" aria-label={words.join(' ')}>
        {words.map((word, i) => (
          <span className="footer__word" key={i} aria-hidden="true">
            {word}
          </span>
        ))}
      </p>
      <FooterContact />
      <div className="footer__base">
        <span>
          © {new Date().getFullYear()} {t(content.brandFull)}
        </span>
        <span>{t(content.footer.line)}</span>
      </div>
    </footer>
  );
}
