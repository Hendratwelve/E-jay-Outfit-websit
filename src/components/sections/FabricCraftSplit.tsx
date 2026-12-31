import { useState } from 'react';
import { publicAsset } from '../../utils/publicAsset';

export default function FabricCraftSplit() {
  const [active, setActive] = useState<'senator' | 'ankara'>('senator');
  const senator = [publicAsset('/assets/products/Screenshot_20261224-163507.png'), 'Stiffened Interlined Collar', 'Concealed Placket', '280GSM Breathable Cashmere Blend'];
  const ankara = [publicAsset('/assets/products/Screenshot_20261224-163533.png'), 'Colorfast 100% Cotton Wax', 'Reinforced Double-Stitch Seams', 'Clear Printed Grain'];
  const details = active === 'senator' ? senator : ankara;

  return (
    <section className="craft-section">
      <div className="craft-image"><img src={details[0]} alt="Garment construction detail" /></div>
      <div className="craft-copy">
        <p className="eyebrow">TOUCH & FEEL</p>
        <h2>Know the cloth<br />before it meets you.</h2>
        <div className="fabric-toggle">
          <button className={active === 'senator' ? 'active' : ''} onClick={() => setActive('senator')}>Plain Senator</button>
          <button className={active === 'ankara' ? 'active' : ''} onClick={() => setActive('ankara')}>Ankara</button>
        </div>
        {details.slice(1).map((detail, index) => (
          <button className="hotspot" key={detail}><span>0{index + 1}</span><strong>{detail}</strong></button>
        ))}
      </div>
    </section>
  );
}
