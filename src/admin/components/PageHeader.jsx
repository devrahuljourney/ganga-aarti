export default function PageHeader({ title, sub, children }) {
  return (
    <header className="a-head">
      <div>
        <h1>{title}</h1>
        {sub && <p>{sub}</p>}
      </div>
      {children && <div className="a-head__actions">{children}</div>}
    </header>
  );
}
