import { useState } from 'react';
import type { Product, YardSelection } from '../../types/catalog';

interface Props { product: Product; onAdd: (selection: YardSelection) => void }

export default function AnkaraYardageSelector({ product, onAdd }: Props) {
  const [yards, setYards] = useState<YardSelection['yards']>('6 Yards Full Piece');
  const [quantity, setQuantity] = useState(1);
  const multipliers = { '3 Yards': 0.6, '6 Yards Full Piece': 1, '12 Yards Wholesale': 1.85 };
  const total = Math.round(product.price * multipliers[yards] * quantity);

  return (
    <div className="selector">
      <p className="eyebrow">{product.fabric}</p>
      <h2>{product.name}</h2>
      <fieldset>
        <legend>Choose yardage</legend>
        <div className="option-list">
          {(['3 Yards','6 Yards Full Piece','12 Yards Wholesale'] as const).map((value) => (
            <button type="button" className={yards === value ? 'active' : ''} key={value} onClick={() => setYards(value)}>{value}</button>
          ))}
        </div>
      </fieldset>
      <div className="quantity">
        <span>Quantity</span>
        <button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
        <strong>{quantity}</strong>
        <button type="button" onClick={() => setQuantity(quantity + 1)}>+</button>
      </div>
      <p className="live-total">Selection total <strong>₦{new Intl.NumberFormat('en-NG').format(total)}</strong></p>
      <button className="primary-action" onClick={() => onAdd({ yards, quantity })}>Add to WhatsApp Selection</button>
    </div>
  );
}
