import { useState } from 'react';
import type { Product } from '../../types/catalog';

interface Props { products: Product[]; onSelect: (product: Product) => void }

const filters = ['All', 'Plain Senator', 'Ankara Ready-to-Wear', 'Unisex', 'Raw Textiles'];

export default function CategoryShowcase({ products, onSelect }: Props) {
  const [activeFilter, setActiveFilter] = useState('All');

  const visibleProducts = products.filter((product) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Unisex') return product.collection.includes('Unisex');
    if (activeFilter === 'Raw Textiles') return product.collection.includes('Wrappers') || product.collection.includes('Textiles');
    return product.collection === activeFilter;
  });

  return (
    <section className="category-section" id="shop">
      <header className="section-heading">
        <div>
          <p className="eyebrow">THE E-JAY EDIT</p>
          <h2>Made for presence.</h2>
        </div>
        <p className="catalog-count">{String(visibleProducts.length).padStart(2, '0')} pieces</p>
      </header>

      <div className="catalog-toolbar" role="tablist" aria-label="Product categories">
        {filters.map((filter) => (
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === filter}
            className={activeFilter === filter ? 'active' : ''}
            onClick={() => setActiveFilter(filter)}
            key={filter}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="product-grid">
        {visibleProducts.map((product, index) => (
          <article className="product-card" key={product.id}>
            <button className="product-media" onClick={() => onSelect(product)} aria-label={`Select ${product.name}`}>
              <img src={product.image} alt={product.name} />
              <img className="secondary-image" src={product.hoverImage} alt="" />
              <span className="product-index">0{index + 1}</span>
            </button>
            <div className="product-meta">
              <div><p className="collection">{product.collection}</p><h3>{product.name}</h3></div>
              <p className="price">₦{new Intl.NumberFormat('en-NG').format(product.price)}</p>
            </div>
            <p className="fabric-tag">{product.fabric}</p>
            <button className="text-action" onClick={() => onSelect(product)}>Select Fit / Yards <span>→</span></button>
          </article>
        ))}
      </div>
    </section>
  );
}
