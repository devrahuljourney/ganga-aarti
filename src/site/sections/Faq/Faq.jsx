import { useSite } from '../../../context/SiteProvider';
import Accordion from '../../components/Accordion/Accordion';
import SplitText from '../../components/SplitText/SplitText';
import Reveal from '../../components/Reveal/Reveal';
import TransitionLink from '../../components/TransitionLink/TransitionLink';
import Icon from '../../components/Icon/Icon';
import GangaLine from '../../art/GangaLine';
import './Faq.css';

export default function Faq({ theme = 'theme-light' }) {
  const { content, t } = useSite();
  const { faq, ui } = content;
  const items = faq.items.map(item => ({ q: t(item.q), a: t(item.a) }));

  return (
    <section className={`faq section ${theme}`}>
      <GangaLine from="right" to="right" />
      <div className="faq__grid container">
        <div className="faq__side">
          <Reveal as="span" className="label">
            {t(faq.label)}
          </Reveal>
          <SplitText as="h2" className="display-2" text={t(faq.title)} />
          <Reveal>
            <TransitionLink to="/contact" className="text-link">
              {t(ui.book)}
              <Icon name="arrow" />
            </TransitionLink>
          </Reveal>
        </div>
        <Reveal>
          <Accordion items={items} />
        </Reveal>
      </div>
    </section>
  );
}
