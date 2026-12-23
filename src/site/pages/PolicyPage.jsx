import { useParams } from 'react-router-dom';
import { useSite } from '../../context/SiteProvider';
import { usePageTitle } from '../../hooks/usePageTitle';
import PageHeader from '../layout/PageHeader/PageHeader';
import Reveal from '../components/Reveal/Reveal';
import PolicyLinks from './contact/PolicyLinks';
import NotFoundPage from './NotFoundPage';
import './contact/Policy.css';

const parse = body =>
  String(body || '')
    .split(/\n\s*\n/)
    .map(block => block.split('\n').filter(Boolean))
    .filter(lines => lines.length)
    .map(([heading, ...rest]) => (rest.length ? { heading, text: rest } : { heading: '', text: [heading] }));

export default function PolicyPage() {
  const { slug } = useParams();
  const { content, t } = useSite();
  const policy = content.policies.find(item => item.slug === slug);
  usePageTitle(policy ? t(policy.title) : '');
  if (!policy) return <NotFoundPage />;

  return (
    <>
      <PageHeader label={t(content.footer.policies)} title={t(policy.title)} crumbs={[{ label: t(policy.title) }]} />
      <section className="policy section theme-light">
        <div className="policy__body container">
          {parse(t(policy.body)).map((block, i) => (
            <Reveal className="policy__block" key={i}>
              {block.heading && (
                <h2>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  {block.heading}
                </h2>
              )}
              {block.text.map((line, j) => (
                <p key={j}>{line}</p>
              ))}
            </Reveal>
          ))}
        </div>
      </section>
      <PolicyLinks exclude={slug} />
    </>
  );
}
