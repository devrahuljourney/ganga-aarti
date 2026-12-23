import { useSite } from '../../../context/SiteProvider';
import RevealImage from '../../components/RevealImage/RevealImage';
import Reveal from '../../components/Reveal/Reveal';
import GangaLine from '../../art/GangaLine';

export default function TeamGroup() {
  const { content, t } = useSite();
  const { team } = content;

  return (
    <section className="tgroup section theme-dark">
      <GangaLine from="right" to="left" />
      <div className="container">
        <figure className="tgroup__figure">
          <RevealImage src={team.groupImage} alt={t(team.groupCaption)} />
          <figcaption className="display-3">{t(team.groupCaption)}</figcaption>
        </figure>
        <Reveal className="tgroup__members" stagger={0.1}>
          {team.members.map((member, i) => (
            <div className="tgroup__member" key={i}>
              <span className="tgroup__n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{t(member.name)}</h3>
              <p>{t(member.role)}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
