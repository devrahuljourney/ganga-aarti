import SplitWords from '../../components/SplitWords/SplitWords';

export default function RiteStep({ index, name, line, active }) {
  return (
    <article className={`rite-step ${active ? 'is-active' : ''}`} aria-hidden={!active}>
      <span className="rite-step__count">0{index + 1}</span>
      <SplitWords as="h3" className="rite-step__name gold-text" text={name} reveal="none" />
      <p className="rite-step__line">{line}</p>
    </article>
  );
}
