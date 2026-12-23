export const STATUSES = [
  { id: 'new', label: 'New' },
  { id: 'called', label: 'Called' },
  { id: 'booked', label: 'Booked' },
  { id: 'closed', label: 'Closed' }
];

export default function StatusFilter({ value, onChange, counts }) {
  const options = [{ id: 'all', label: 'All' }, ...STATUSES];
  return (
    <div className="a-tabs" role="tablist">
      {options.map(option => (
        <button key={option.id} role="tab" aria-selected={value === option.id} className={value === option.id ? 'is-active' : ''} onClick={() => onChange(option.id)}>
          {option.label}
          <span>{counts[option.id] || 0}</span>
        </button>
      ))}
    </div>
  );
}
