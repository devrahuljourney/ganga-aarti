import { useRef } from 'react';
import { gsap, useGSAP } from '../../lib/gsap';
import { useSite } from '../../context/SiteProvider';
import Icon from '../components/Icon/Icon';
import { useEnquiry } from './useEnquiry';
import ProgressLine from './ProgressLine';
import StepOccasion from './StepOccasion';
import StepDetails from './StepDetails';
import StepYou from './StepYou';
import EnquiryDone from './EnquiryDone';
import './Enquiry.css';

export default function EnquiryWizard() {
  const { content, t } = useSite();
  const copy = content.enquiry;
  const form = useEnquiry();
  const ref = useRef(null);
  const { step, status } = form;

  useGSAP(
    () => {
      gsap.fromTo(ref.current.querySelector('.wiz__panel'), { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' });
    },
    { scope: ref, dependencies: [step, status === 'done'] }
  );

  const submit = event => {
    event.preventDefault();
    if (step < 2) form.next();
    else form.submit();
  };

  if (status === 'done') {
    return (
      <div ref={ref} className="wiz">
        <div className="wiz__panel">
          <EnquiryDone values={form.values} reference={form.reference} onAgain={form.reset} />
        </div>
      </div>
    );
  }

  return (
    <form ref={ref} className="wiz" onSubmit={submit} noValidate>
      <ProgressLine steps={copy.steps.map(t)} step={step} onSelect={form.goTo} />
      <div className="wiz__panel">
        {step === 0 && <StepOccasion form={form} />}
        {step === 1 && <StepDetails form={form} />}
        {step === 2 && <StepYou form={form} />}
      </div>
      {status === 'error' && <p className="wiz__fail">{t(copy.fail)}</p>}
      <div className="wiz__nav">
        {step > 0 ? (
          <button type="button" className="text-link" onClick={form.back}>
            <Icon name="arrowLeft" />
            {t(copy.back)}
          </button>
        ) : (
          <span />
        )}
        <button type="submit" className="btn btn--primary" disabled={status === 'sending'}>
          {step < 2 ? t(copy.next) : status === 'sending' ? t(copy.sending) : t(copy.send)}
          <Icon name="arrow" />
        </button>
      </div>
    </form>
  );
}
