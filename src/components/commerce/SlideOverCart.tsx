import { X } from 'lucide-react';
import { brandCopy } from '../../data/brandCopy';

export interface CartItem { id: string; name: string; detail: string; price: number }
interface Props { items: CartItem[]; open: boolean; onClose: () => void }

export default function SlideOverCart({ items, open, onClose }: Props) {
  const total = items.reduce((sum, item) => sum + item.price, 0);
  const message = [`Hello E-jay Outfit, I would like to order:`, ...items.map((item, index) => `${index + 1}. ${item.name} — ${item.detail} — ₦${new Intl.NumberFormat('en-NG').format(item.price)}`), `Total: ₦${new Intl.NumberFormat('en-NG').format(total)}`].join('\n');
  const whatsappUrl = `https://wa.me/${brandCopy.whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <aside className={`cart-drawer ${open ? 'open' : ''}`} aria-hidden={!open}>
      <header><div><p className="eyebrow">MY SELECTION</p><h2>{items.length} item{items.length === 1 ? '' : 's'}</h2></div><button onClick={onClose} aria-label="Close selection"><X /></button></header>
      <div className="cart-items">{items.length === 0 ? <p>Your selection is empty.</p> : items.map((item) => <article key={item.id}><div><h3>{item.name}</h3><p>{item.detail}</p></div><strong>₦{new Intl.NumberFormat('en-NG').format(item.price)}</strong></article>)}</div>
      <footer><div className="cart-total"><span>Estimated total</span><strong>₦{new Intl.NumberFormat('en-NG').format(total)}</strong></div><a className="whatsapp-action" href={whatsappUrl} target="_blank" rel="noreferrer">Send Selection to WhatsApp</a><p className="delivery-note">{brandCopy.delivery}</p></footer>
    </aside>
  );
}
