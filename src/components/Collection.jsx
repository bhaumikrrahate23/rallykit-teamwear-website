import { useState } from 'react';
import { PRODUCTS, PRODUCT_CATEGORIES } from '../data/products';
import ProductCard from './ProductCard';
import ProductModal from './ProductModal';

export default function Collection() {
  const [activeCategory, setActiveCategory] = useState('All Gear');
  const [modalState, setModalState] = useState(null);

  const filteredProducts =
    activeCategory === 'All Gear'
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.category === activeCategory);

  const handleQuickView = (product, color, size) => {
    setModalState({ product, color, size });
  };

  return (
    <section
      id="collection"
      className="rk-collection"
      aria-labelledby="collection-heading"
    >
      <div className="rk-container">
        <div className="rk-collection__header">
          <div>
            <p className="rk-eyebrow rk-eyebrow--dark">01 / THE COLLECTION</p>
            <h2
              id="collection-heading"
              className="rk-section-title rk-collection__title"
            >
              THE STARTING LINEUP
            </h2>
          </div>

          <div
            className="rk-filters"
            role="group"
            aria-label="Filter collection by category"
          >
            {PRODUCT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  className={`rk-filter-btn ${
                    isActive ? 'rk-filter-btn--active' : ''
                  }`}
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="rk-product-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={handleQuickView}
            />
          ))}
        </div>
      </div>

      {modalState && (
        <ProductModal
          product={modalState.product}
          initialColor={modalState.color}
          initialSize={modalState.size}
          onClose={() => setModalState(null)}
        />
      )}
    </section>
  );
}
