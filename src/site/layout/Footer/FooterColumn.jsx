export default function FooterColumn({ title, children }) {
  return (
    <div className="footer__col">
      <h3 className="footer__title">{title}</h3>
      <div className="footer__list">{children}</div>
    </div>
  );
}
