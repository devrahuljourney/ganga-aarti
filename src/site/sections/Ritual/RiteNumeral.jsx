const DEVANAGARI = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];

const toDeva = n => String(n).padStart(2, '0').split('').map(d => DEVANAGARI[d]).join('');

export default function RiteNumeral({ index }) {
  return (
    <div className="rite-numeral" aria-hidden="true">
      <span key={index}>{toDeva(index + 1)}</span>
    </div>
  );
}
