import { useSite } from '../../../context/SiteProvider';
import RevealImage from '../../components/RevealImage/RevealImage';
import Reveal from '../../components/Reveal/Reveal';
import GangaLine from '../../art/GangaLine';
import LineIcon from '../../art/LineIcon';
import FactList from '../../sections/TeamFeature/FactList';

export default function CeremonyIntro({ item }) {
  const { t } = useSite();
  const facts = [
    { label: ['अवधि', 'Duration'], value: item.duration },
    { label: ['टीम', 'Team'], value: item.team }
  ];

  return (
    <section className="cer-intro section theme-light">
      <GangaLine from="left" to="left" />
      <div className="cer-intro__grid container">
        <div className="cer-intro__text">
          <Reveal>
            <LineIcon name={item.icon} size={56} className="cer-intro__icon" />
          </Reveal>
          <Reveal as="p" className="lead">
            {t(item.intro)}
          </Reveal>
          <Reveal>
            <FactList facts={facts} />
          </Reveal>
          {item.moments?.length > 0 && (
            <Reveal>
              <p className="cer-moments__title">{t(['आरती के लिए उपयुक्त क्षण', 'Moments that suit the aarti'])}</p>
              <ul className="cer-moments">
                {item.moments.map((moment, i) => (
                  <li key={i}>
                    <em>{String(i + 1).padStart(2, '0')}</em>
                    {t(moment)}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>
        <div className="cer-intro__media">
          <RevealImage src={item.video || item.image} poster={item.image} alt={t(item.name)} />
        </div>
      </div>
    </section>
  );
}
