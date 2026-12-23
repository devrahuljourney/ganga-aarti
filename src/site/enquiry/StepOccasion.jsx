import { useSite } from '../../context/SiteProvider';
import Icon from '../components/Icon/Icon';

export default function StepOccasion({ form }) {
  const { content, t } = useSite();

  return (
    <div className="wiz__step">
      <h3 className="wiz__q">{t(['किस अवसर के लिए आरती चाहिए?', 'What is the occasion?'])}</h3>
      <div className={`occ ${form.errors.occasion ? 'has-error' : ''}`}>
        {content.ceremonies.items.map(item => {
          const on = form.values.occasion === item.slug;
          return (
            <button
              type="button"
              key={item.slug}
              className={`occ__card ${on ? 'is-on' : ''}`}
              aria-pressed={on}
              onClick={() => {
                form.set('occasion', item.slug);
              }}
            >
              <img src={item.image} alt="" loading="lazy" />
              <span className="occ__name">{t(item.name)}</span>
              <span className="occ__tick">
                <Icon name="check" size={14} />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
