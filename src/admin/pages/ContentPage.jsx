import { useState } from 'react';
import { useToast } from '../hooks/useToast';
import { useContentDraft } from '../hooks/useContentDraft';
import { getIn } from '../../lib/path';
import { SECTIONS } from '../schema';
import PageHeader from '../components/PageHeader';
import FieldRenderer from '../fields/FieldRenderer';

export default function ContentPage() {
  const { draft, change, save, discard, saving, dirty } = useContentDraft();
  const [active, setActive] = useState(SECTIONS[0].id);
  const toast = useToast();
  const section = SECTIONS.find(item => item.id === active);

  const submit = async () => {
    try {
      await save();
      toast('Saved. The website now shows the new content.');
    } catch {
      toast('Could not save. Please try again.', 'error');
    }
  };

  if (!draft) return <p className="a-muted">Loading content…</p>;

  return (
    <>
      <PageHeader title="Website content" sub="Every text has a Hindi and an English version. Changes go live when you save.">
        <button className="a-btn" onClick={discard} disabled={!dirty}>
          Discard
        </button>
        <button className="a-btn a-btn--primary" onClick={submit} disabled={!dirty || saving}>
          {saving ? 'Saving…' : dirty ? 'Save changes' : 'Saved'}
        </button>
      </PageHeader>
      <div className="a-content">
        <nav className="a-content__tabs">
          {SECTIONS.map(item => (
            <button key={item.id} className={item.id === active ? 'is-active' : ''} onClick={() => setActive(item.id)}>
              {item.label}
            </button>
          ))}
        </nav>
        <section className="a-content__form">
          <h2>{section.label}</h2>
          {section.fields.map(field => (
            <FieldRenderer key={field.key ?? 'self'} field={field} root={getIn(draft, section.path)} path={section.path} onChange={change} />
          ))}
        </section>
      </div>
      {dirty && (
        <div className="a-savebar">
          <span>You have unsaved changes</span>
          <button className="a-btn a-btn--primary" onClick={submit} disabled={saving}>
            {saving ? 'Saving…' : 'Save changes'}
          </button>
        </div>
      )}
    </>
  );
}
