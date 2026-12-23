import FieldRenderer from './FieldRenderer';

const move = (list, from, to) => {
  const copy = [...list];
  const [item] = copy.splice(from, 1);
  copy.splice(to, 0, item);
  return copy;
};

export default function ListField({ field, value = [], path, onChange }) {
  const canAdd = !field.max || value.length < field.max;
  return (
    <div className="a-list">
      <div className="a-list__head">
        <span>{field.label}</span>
        <small>{value.length} items</small>
      </div>
      {value.map((item, index) => (
        <div className="a-list__item" key={index}>
          <div className="a-list__bar">
            <strong>
              {field.itemLabel} {index + 1}
            </strong>
            <div>
              <button type="button" disabled={!index} onClick={() => onChange(path, move(value, index, index - 1))} aria-label="Move up">
                ↑
              </button>
              <button type="button" disabled={index === value.length - 1} onClick={() => onChange(path, move(value, index, index + 1))} aria-label="Move down">
                ↓
              </button>
              <button type="button" className="is-danger" onClick={() => window.confirm(`Remove ${field.itemLabel.toLowerCase()} ${index + 1}?`) && onChange(path, value.filter((_, i) => i !== index))}>
                Remove
              </button>
            </div>
          </div>
          {field.item.map(child => (
            <FieldRenderer key={child.key ?? 'self'} field={child} root={item} path={[...path, index]} onChange={onChange} />
          ))}
        </div>
      ))}
      {canAdd && (
        <button type="button" className="a-btn a-list__add" onClick={() => onChange(path, [...value, field.blank()])}>
          + Add {field.itemLabel.toLowerCase()}
        </button>
      )}
    </div>
  );
}
