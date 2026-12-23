export default function GalleryFilters({ filters, active, onChange }) {
  return (
    <div className="gfilters" role="tablist">
      {filters.map(filter => (
        <button key={filter.slug} role="tab" aria-selected={active === filter.slug} className={`gfilter ${active === filter.slug ? 'is-active' : ''}`} onClick={() => onChange(filter.slug)}>
          {filter.label}
        </button>
      ))}
    </div>
  );
}
