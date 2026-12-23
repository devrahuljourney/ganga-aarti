import { useRef } from 'react';
import { gsap, useGSAP } from '../../../lib/gsap';
import { useSite } from '../../../context/SiteProvider';
import Diya from '../../components/Diya/Diya';

export default function EnquiryDone({ onAgain }) {
  const { t, content } = useSite();
  const ref = useRef(null);

  useGSAP(
    () => {
      gsap.from(ref.current.children, { y: 40, opacity: 0, stagger: 0.12, duration: 1.2, ease: 'expo.out' });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className="enquiry-done" role="status">
      <Diya className="enquiry-done__diya" />
      <h3 className="gold-text">{t(content.enquiry.done)}</h3>
      <p>{t(content.enquiry.doneSub)}</p>
      <button className="btn btn--ghost" onClick={onAgain}>
        {t(content.enquiry.again)}
      </button>
    </div>
  );
}
