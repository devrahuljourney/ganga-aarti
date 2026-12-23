import { useMemo, useState } from 'react';
import { defaults } from '../../data/defaults';
import { downloadCsv } from '../lib/csv';
import { useEnquiries } from '../hooks/useEnquiries';
import PageHeader from '../components/PageHeader';
import StatusFilter from '../components/StatusFilter';
import EnquiryCard from '../components/EnquiryCard';
import EmptyState from '../components/EmptyState';

const occasionLabel = id => defaults.occasions.items.find(item => item.id === id)?.name[1] || id || '—';

export default function EnquiriesPage() {
  const { items, loading, error, refresh, update, remove } = useEnquiries();
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');

  const counts = useMemo(() => items.reduce((acc, item) => ({ ...acc, all: acc.all + 1, [item.status]: (acc[item.status] || 0) + 1 }), { all: 0 }), [items]);

  const visible = items.filter(item => (filter === 'all' || item.status === filter) && `${item.name} ${item.city} ${item.phone}`.toLowerCase().includes(query.toLowerCase()));

  const exportAll = () =>
    downloadCsv(`kashi-jyot-enquiries-${new Date().toISOString().slice(0, 10)}.csv`, items, [
      { label: 'Received', value: row => row.createdAt },
      { label: 'Name', value: row => row.name },
      { label: 'Phone', value: row => row.phone },
      { label: 'City', value: row => row.city },
      { label: 'Event date', value: row => row.date },
      { label: 'Occasion', value: row => occasionLabel(row.occasion) },
      { label: 'Team', value: row => row.team },
      { label: 'Message', value: row => row.message },
      { label: 'Status', value: row => row.status },
      { label: 'Note', value: row => row.note }
    ]);

  return (
    <>
      <PageHeader title="Enquiries" sub="Everyone who filled the booking form on the website.">
        <button className="a-btn" onClick={refresh}>
          Refresh
        </button>
        <button className="a-btn" onClick={exportAll} disabled={!items.length}>
          Export CSV
        </button>
      </PageHeader>
      <div className="a-toolbar">
        <StatusFilter value={filter} onChange={setFilter} counts={counts} />
        <input className="a-search" placeholder="Search name, city or phone" value={query} onChange={event => setQuery(event.target.value)} />
      </div>
      {error && <EmptyState title="Could not load enquiries" text="Check that the server is running, then refresh." />}
      {!loading && !error && !visible.length && <EmptyState title="No enquiries here yet" text="New enquiries from the website appear here as soon as they are sent." />}
      <div className="a-enquiries">
        {visible.map(entry => (
          <EnquiryCard
            key={entry.id}
            entry={entry}
            occasionName={occasionLabel(entry.occasion)}
            onUpdate={patch => update(entry.id, patch)}
            onDelete={() => window.confirm(`Delete the enquiry from ${entry.name}?`) && remove(entry.id)}
          />
        ))}
      </div>
    </>
  );
}
