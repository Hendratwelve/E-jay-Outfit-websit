import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { Menu, ShoppingBag } from 'lucide-react';
import HeroBoutiqueScrub from './components/sections/HeroBoutiqueScrub';
import CategoryIntro from './components/sections/CategoryIntro';
import CategoryShowcase from './components/sections/CategoryShowcase';
import FabricCraftSplit from './components/sections/FabricCraftSplit';
import SenatorFitSelector from './components/commerce/SenatorFitSelector';
import AnkaraYardageSelector from './components/commerce/AnkaraYardageSelector';
import SlideOverCart, { type CartItem } from './components/commerce/SlideOverCart';
import { catalog } from './data/catalog';
import type { Product, TailoredSelection, YardSelection } from './types/catalog';
import './App.css';

export default function App() {
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    let frame = 0;
    const raf = (time: number) => { lenis.raf(time); frame = requestAnimationFrame(raf); };
    frame = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(frame); lenis.destroy(); };
  }, []);

  const addTailored = (selection: TailoredSelection) => {
    if (!activeProduct) return;
    const detail = `${selection.size} • ${selection.sleeve}${selection.bespoke ? ` • Bespoke: ${Object.entries(selection.measurements).map(([key, value]) => `${key} ${value}"`).join(', ')}` : ''}`;
    setCartItems((items) => [...items, { id: `${activeProduct.id}-${Date.now()}`, name: activeProduct.name, detail, price: activeProduct.price }]);
    setActiveProduct(null); setCartOpen(true);
  };

  const addYards = (selection: YardSelection) => {
    if (!activeProduct) return;
    const multipliers = { '3 Yards': 0.6, '6 Yards Full Piece': 1, '12 Yards Wholesale': 1.85 };
    const price = Math.round(activeProduct.price * multipliers[selection.yards] * selection.quantity);
    setCartItems((items) => [...items, { id: `${activeProduct.id}-${Date.now()}`, name: activeProduct.name, detail: `${selection.yards} • Quantity ${selection.quantity}`, price }]);
    setActiveProduct(null); setCartOpen(true);
  };

  return (
    <>
      <header className="nav"><button aria-label="Open menu"><Menu /></button><a className="brand" href="#top">E-JAY <span>OUTFIT</span></a><button className="cart-button" onClick={() => setCartOpen(true)} aria-label="Open selection"><ShoppingBag /><span>{cartItems.length}</span></button></header>
      <main id="top">
        <HeroBoutiqueScrub />
        <CategoryIntro />
        <CategoryShowcase products={catalog} onSelect={setActiveProduct} />
        <FabricCraftSplit />
      </main>
      <footer className="footer"><a className="brand" href="#top">E-JAY <span>OUTFIT</span></a><p>Tailored presence. From Calabar to everywhere.</p></footer>
      {activeProduct && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveProduct(null); }}><div className="selector-modal"><button className="modal-close" onClick={() => setActiveProduct(null)}>Close</button>{activeProduct.engine === 'tailored' ? <SenatorFitSelector product={activeProduct} onAdd={addTailored} /> : <AnkaraYardageSelector product={activeProduct} onAdd={addYards} />}</div></div>}
      <SlideOverCart items={cartItems} open={cartOpen} onClose={() => setCartOpen(false)} />
      {cartOpen && <button className="drawer-scrim" aria-label="Close selection" onClick={() => setCartOpen(false)} />}
    </>
  );
}
