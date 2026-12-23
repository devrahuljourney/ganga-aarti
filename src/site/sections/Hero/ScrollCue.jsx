import { useSite } from '../../../context/SiteProvider';

export default function ScrollCue() {
  const { t, content } = useSite();
  return (
    <div className="scroll-cue" aria-hidden="true">
      <span>{t(content.ui.scroll)}</span>
      <i />
    </div>
  );
}
