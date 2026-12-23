import BilingualField from './BilingualField';
import PlainField from './PlainField';
import MediaField from './MediaField';
import NumbersField from './NumbersField';
import ListField from './ListField';

export default function FieldRenderer({ field, root, path, onChange }) {
  const own = field.key === null ? path : [...path, field.key];
  const value = field.key === null ? root : root?.[field.key];
  const set = next => onChange(own, next);

  switch (field.type) {
    case 'bilingual':
      return <BilingualField label={field.label} value={value} onChange={set} multiline={field.multiline} />;
    case 'plain':
      return <PlainField label={field.label} value={value} onChange={set} />;
    case 'media':
      return <MediaField label={field.label} value={value} onChange={set} accept={field.accept} />;
    case 'numbers':
      return <NumbersField label={field.label} value={value} onChange={set} />;
    case 'list':
      return <ListField field={field} value={value} path={own} onChange={onChange} />;
    case 'group':
      return field.fields.map(child => <FieldRenderer key={child.key} field={child} root={value} path={own} onChange={onChange} />);
    default:
      return null;
  }
}
