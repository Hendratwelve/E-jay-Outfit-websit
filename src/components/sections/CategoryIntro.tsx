export default function CategoryIntro() {
  const categories = [
    ['01', 'Plain Senator Sets', 'Cashmere-blend two-piece sets in considered colour.'],
    ['02', 'Ankara Ready-to-Wear', 'Structured Senators, boubous, two-pieces and shirts.'],
    ['03', 'Unisex Street-Native', 'Relaxed kaftans and drop-shoulder Ankara sets.'],
    ['04', 'Raw Wrappers & Textiles', 'Six-yard Ankara, Swiss voile lace and senator fabrics.'],
  ];
  return <section className="pillar-grid">{categories.map(([number, title, text]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}</section>;
}
