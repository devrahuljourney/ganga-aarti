import SplitText from '../SplitText/SplitText';
import Reveal from '../Reveal/Reveal';
import './SectionHead.css';

export default function SectionHead({ label, title, sub, align = 'left', aside, size = 'display-2' }) {
  return (
    <header className={`section-head section-head--${align}`}>
      <div className="section-head__main">
        {label && (
          <Reveal as="span" className={`label ${align === 'center' ? 'label--center' : ''}`} y={12}>
            {label}
          </Reveal>
        )}
        <SplitText as="h2" className={size} text={title} />
      </div>
      {(sub || aside) && (
        <Reveal className="section-head__aside" delay={0.2}>
          {sub && <p className="lead">{sub}</p>}
          {aside}
        </Reveal>
      )}
    </header>
  );
}
