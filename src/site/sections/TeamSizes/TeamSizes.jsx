import { useSite } from '../../../context/SiteProvider';
import SectionHead from '../../components/SectionHead/SectionHead';
import Reveal from '../../components/Reveal/Reveal';
import GangaLine from '../../art/GangaLine';
import TeamCard from './TeamCard';
import './TeamSizes.css';

export default function TeamSizes() {
  const { content, t } = useSite();
  const { teams } = content;

  return (
    <section className="tsizes section theme-dark-2">
      <GangaLine from="right" to="right" />
      <div className="container">
        <SectionHead label={t(teams.label)} title={t(teams.title)} sub={t(teams.sub)} />
        <Reveal className="tsizes__grid" stagger={0.12}>
          {teams.items.map(item => (
            <TeamCard key={item.size} item={item} />
          ))}
        </Reveal>
        <Reveal as="p" className="tsizes__host">
          {t(teams.host)}
        </Reveal>
      </div>
    </section>
  );
}
