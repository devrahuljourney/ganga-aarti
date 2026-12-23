import { useState } from 'react';
import { STATUSES } from './StatusFilter';

const formatDate = value => (value ? new Date(value).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—');
const formatTime = value => new Date(value).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });

export default function EnquiryCard({ entry, occasionName, onUpdate, onDelete }) {
  const [note, setNote] = useState(entry.note || '');
  const digits = entry.phone.replace(/\D/g, '');
  const wa = digits.length === 10 ? `91${digits}` : digits;

  return (
    <article className={`a-enquiry a-enquiry--${entry.status}`}>
      <div className="a-enquiry__top">
        <div>
          <h3>{entry.name}</h3>
          <small>Received {formatTime(entry.createdAt)}</small>
        </div>
        <select value={entry.status} onChange={event => onUpdate({ status: event.target.value })} className={`a-status a-status--${entry.status}`}>
          {STATUSES.map(status => (
            <option key={status.id} value={status.id}>
              {status.label}
            </option>
          ))}
        </select>
      </div>
      <dl className="a-enquiry__facts">
        <div>
          <dt>Event date</dt>
          <dd>{formatDate(entry.date)}</dd>
        </div>
        <div>
          <dt>City</dt>
          <dd>{entry.city}</dd>
        </div>
        <div>
          <dt>Occasion</dt>
          <dd>{occasionName}</dd>
        </div>
        <div>
          <dt>Team</dt>
          <dd>{entry.team ? `${entry.team} pandits` : 'Not sure'}</dd>
        </div>
      </dl>
      {entry.message && <p className="a-enquiry__message">“{entry.message}”</p>}
      <textarea className="a-enquiry__note" placeholder="Private note, e.g. quoted price or follow-up date" value={note} onChange={event => setNote(event.target.value)} onBlur={() => note !== (entry.note || '') && onUpdate({ note })} rows="2" />
      <div className="a-enquiry__actions">
        <a className="a-btn a-btn--primary" href={`tel:${entry.phone}`}>
          Call {entry.phone}
        </a>
        <a className="a-btn" href={`https://wa.me/${wa}`} target="_blank" rel="noreferrer">
          WhatsApp
        </a>
        <button className="a-btn a-btn--danger" onClick={onDelete}>
          Delete
        </button>
      </div>
    </article>
  );
}
