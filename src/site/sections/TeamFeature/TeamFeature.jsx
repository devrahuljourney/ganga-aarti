import { useSite } from '../../../context/SiteProvider';
import SectionHead from '../../components/SectionHead/SectionHead';
import RevealImage from '../../components/RevealImage/RevealImage';
import Reveal from '../../components/Reveal/Reveal';
import TransitionLink from '../../components/TransitionLink/TransitionLink';
import Icon from '../../components/Icon/Icon';
import Torana from '../../art/Torana';
import GangaLine from '../../art/GangaLine';
import FactList from './FactList';
import './TeamFeature.css';

export default function TeamFeature({ full = false }) {
  const { content, t } = useSite();
  const { team, ui } = content;
  const { lead } = team;

  return (
    <section className="tfeat section theme-light">
      <GangaLine from="left" to="left" />
      <div className="container">
        {!full && <SectionHead label={t(team.label)} title={t(team.title)} />}
        <div className="tfeat__grid">
          <Torana className="tfeat__arch">
            <RevealImage src={lead.image} alt={t(lead.name)} />
          </Torana>
          <Reveal className="tfeat__text" stagger={0.1}>
            <span className="label">{t(lead.role)}</span>
            <h3 className="display-2">{t(lead.name)}</h3>
            <p className="lead">{t(lead.bio)}</p>
            {full && <p className="muted">{t(lead.bio2)}</p>}
            <FactList facts={lead.facts} />
            {!full && (
              <TransitionLink to="/team" className="text-link">
                {t(ui.readMore)}
                <Icon name="arrow" />
              </TransitionLink>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
