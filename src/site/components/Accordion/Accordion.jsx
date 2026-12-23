import { useRef, useState } from 'react';
import { gsap, useGSAP } from '../../../lib/gsap';
import Icon from '../Icon/Icon';
import './Accordion.css';

function AccordionItem({ question, answer, open, onToggle, index }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      gsap.to(ref.current.querySelector('.acc__panel'), { height: open ? 'auto' : 0, duration: 0.7, ease: 'power3.inOut' });
    },
    { scope: ref, dependencies: [open] }
  );

  return (
    <div ref={ref} className={`acc__item ${open ? 'is-open' : ''}`}>
      <button className="acc__q" onClick={onToggle} aria-expanded={open}>
        <span className="acc__n">{String(index + 1).padStart(2, '0')}</span>
        <span className="acc__text">{question}</span>
        <Icon name="plus" className="acc__icon" />
      </button>
      <div className="acc__panel" style={{ height: 0 }}>
        <p>{answer}</p>
      </div>
    </div>
  );
}

export default function Accordion({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="acc">
      {items.map((item, i) => (
        <AccordionItem key={i} index={i} question={item.q} answer={item.a} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
      ))}
    </div>
  );
}
