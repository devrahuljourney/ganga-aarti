import { NavLink, Outlet } from 'react-router-dom';

const LINKS = [
  { to: '/admin', label: 'Enquiries', end: true },
  { to: '/admin/content', label: 'Website content' },
  { to: '/admin/media', label: 'Photos & videos' }
];

export default function AdminLayout({ onSignOut }) {
  return (
    <div className="a-layout">
      <aside className="a-side">
        <div className="a-side__brand">
          <span className="a-side__flame" />
          Kashi Jyot
        </div>
        <nav className="a-side__nav">
          {LINKS.map(link => (
            <NavLink key={link.to} to={link.to} end={link.end} className={({ isActive }) => (isActive ? 'is-active' : '')}>
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="a-side__foot">
          <a href="/" target="_blank" rel="noreferrer">
            View website ↗
          </a>
          <button onClick={onSignOut}>Sign out</button>
        </div>
      </aside>
      <main className="a-main">
        <Outlet />
      </main>
    </div>
  );
}
