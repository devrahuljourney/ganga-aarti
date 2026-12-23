import { useRef, useState } from 'react';
import { gsap, useGSAP } from '../../../lib/gsap';
import { useSite } from '../../../context/SiteProvider';
import { useSmokeMood } from '../../components/Smoke/useSmokeMood';
import MediaFrame from '../../components/MediaFrame/MediaFrame';
import SplitWords from '../../components/SplitWords/SplitWords';
import EnquiryForm from './EnquiryForm';
import EnquiryDone from './EnquiryDone';
import ContactLinks from './ContactLinks';
import './Enquiry.css';

export default function Enquiry() {
  const { t, content } = useSite();
  const ref = useRef(null);
  const [sent, setSent] = useState(false);
  useSmokeMood(ref, 'petal');

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref);
      gsap.from(q('.enquiry__card'), { y: 120, rotateX: 18, opacity: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: ref.current, start: 'top 65%' } });
      gsap.fromTo(q('.enquiry__bg'), { scale: 1.3 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom bottom', scrub: true } });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} className="enquiry section" id="enquiry">
      <MediaFrame className="enquiry__bg" src={content.enquiry.background} />
      <div className="enquiry__veil" />
      <div className="enquiry__grid">
        <div className="enquiry__intro">
          <span className="eyebrow">{t(content.enquiry.eyebrow)}</span>
          <SplitWords as="h2" className="section-title" text={t(content.enquiry.title)} />
          <p>{t(content.enquiry.sub)}</p>
          <ContactLinks />
        </div>
        <div className="enquiry__card">{sent ? <EnquiryDone onAgain={() => setSent(false)} /> : <EnquiryForm onSent={() => setSent(true)} />}</div>
      </div>
    </section>
  );
}
