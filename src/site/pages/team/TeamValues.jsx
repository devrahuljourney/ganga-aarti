import { useSite } from '../../../context/SiteProvider';
import Reveal from '../../components/Reveal/Reveal';
import LineIcon from '../../art/LineIcon';

const ICONS = ['lotus', 'ghanti', 'kalash'];

export default function TeamValues() {
  const { content, t } = useSite();

  return (
    <section className="tvalues section section--tight theme-light">
      <Reveal className="tvalues__grid container" stagger={0.12}>
        {content.team.values.map((value, i) => (
          <article className="tvalue" key={i}>
            <LineIcon name={ICONS[i % ICONS.length]} size={44} />
            <h3 className="display-4">{t(value.title)}</h3>
            <p className="muted">{t(value.text)}</p>
          </article>
        ))}
      </Reveal>
    </section>
  );
}
