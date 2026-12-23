export default function EmptyState({ title, text }) {
  return (
    <div className="a-empty">
      <span className="a-empty__flame" />
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}
