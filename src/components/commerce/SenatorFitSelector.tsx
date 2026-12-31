import { useState } from 'react';
import type { Product, TailoredSelection } from '../../types/catalog';

interface Props { product: Product; onAdd: (selection: TailoredSelection) => void }

export default function SenatorFitSelector({ product, onAdd }: Props) {
  const [size, setSize] = useState('M');
  const [sleeve, setSleeve] = useState<TailoredSelection['sleeve']>('Long Sleeve');
  const [bespoke, setBespoke] = useState(false);
  const [measurements, setMeasurements] = useState<Record<string, string>>({});
  const fields = ['Neck', 'Chest', 'Sleeve', 'Top Length', 'Trouser Length'];
  const complete = !bespoke || fields.every((field) => Number(measurements[field]) > 0);

  return (
    <div className="selector">
      <p className="eyebrow">{product.fabric}</p><h2>{product.name}</h2>
      <fieldset><legend>Standard size</legend><div className="size-pills">{['S','M','L','XL','2XL','3XL'].map((value) => <button type="button" className={size === value ? 'active' : ''} key={value} onClick={() => setSize(value)}>{value}</button>)}</div></fieldset>
      <fieldset><legend>Sleeve</legend><div className="option-list">{(['Long Sleeve','Short Sleeve','3-Quarter'] as const).map((value) => <button type="button" className={sleeve === value ? 'active' : ''} key={value} onClick={() => setSleeve(value)}>{value}</button>)}</div></fieldset>
      <label className="bespoke-toggle"><input type="checkbox" checked={bespoke} onChange={(event) => setBespoke(event.target.checked)} /><span>Bespoke tailor measurements</span></label>
      {bespoke && <div className="measurement-grid">{fields.map((field) => <label key={field}>{field}<input type="number" min="1" placeholder="inches" value={measurements[field] ?? ''} onChange={(event) => setMeasurements({ ...measurements, [field]: event.target.value })} /></label>)}</div>}
      <button className="primary-action" disabled={!complete} onClick={() => onAdd({ size, sleeve, bespoke, measurements })}>Add to WhatsApp Selection</button>
    </div>
  );
}
