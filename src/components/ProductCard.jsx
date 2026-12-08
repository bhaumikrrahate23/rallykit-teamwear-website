import { useState } from 'react';
import { Eye, Plus } from 'lucide-react';
import { SHIPPING_FEE, formatPrice } from '../data/products';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product, onQuickView }) {
  const { addToCart } = useCart();
  const [selectedColor, setSelectedColor] = useState(product.colors[0].name);
  const [selectedSize, setSelectedSize] = useState(
    product.sizes.includes('M') ? 'M' : product.sizes[0]
  );

  const imageClass = [
    'rk-card__img',
    product.imageMode === 'contain' ? 'rk-card__img--contain' : '',
    product.imageMode === 'blend' ? 'rk-card__img--blend' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const handleAdd = () => {
    addToCart({
      productId: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      image: product.image,
      color: selectedColor,
      size: selectedSize,
      quantity: 1,
      isCustom: false,
    });
  };

  return (
    <article className="rk-ecom-card">
      <div
        className="rk-card__media rk-ecom-card__media"
        onClick={() => onQuickView(product, selectedColor, selectedSize)}
        role="button"
        tabIndex={0}
        aria-label={`Quick view ${product.name}`}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onQuickView(product, selectedColor, selectedSize);
          }
        }}
      >
        <span className="rk-ecom-badge">{product.badge}</span>
        <span className="rk-ecom-num">{product.number}</span>
        <img
          src={product.image}
          alt={`${product.name} — RALLYKIT ${product.category}`}
          className={imageClass}
          loading="lazy"
        />
        <span className="rk-ecom-spec">{product.specTag}</span>
      </div>

      <div className="rk-ecom-card__body">
        <div className="rk-ecom-card__top">
          <div>
            <p className="rk-ecom-card__cat">{product.category}</p>
            <h3 className="rk-ecom-card__name">{product.name}</h3>
          </div>
          <div className="rk-ecom-card__price-col">
            <span className="rk-ecom-card__price">{formatPrice(product.price)}</span>
            <span className="rk-ecom-card__ship">+{formatPrice(SHIPPING_FEE)} shipping</span>
          </div>
        </div>

        <p className="rk-ecom-card__desc">{product.shortDesc}</p>

        {/* Colour Selector */}
        <div className="rk-ecom-card__variant">
          <div className="rk-ecom-swatches" role="group" aria-label={`Colours for ${product.name}`}>
            {product.colors.map((color) => {
              const isSelected = selectedColor === color.name;
              return (
                <button
                  key={color.name}
                  type="button"
                  className={`rk-color-circle ${
                    isSelected ? 'rk-color-circle--active' : ''
                  }`}
                  style={{ backgroundColor: color.hex }}
                  onClick={() => setSelectedColor(color.name)}
                  aria-label={`Select colour ${color.name}`}
                  aria-pressed={isSelected}
                  title={color.name}
                />
              );
            })}
            <span className="rk-ecom-selected-label">{selectedColor}</span>
          </div>
        </div>

        {/* Size Selector */}
        <div className="rk-ecom-card__variant">
          <span className="rk-ecom-size-label">Size: {selectedSize}</span>
          <div className="rk-ecom-sizes" role="group" aria-label={`Sizes for ${product.name}`}>
            {product.sizes.map((size) => {
              const isSelected = selectedSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  className={`rk-size-chip ${
                    isSelected ? 'rk-size-chip--active' : ''
                  }`}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>

        {/* Actions */}
        <div className="rk-ecom-card__actions">
          <button
            type="button"
            className="rk-btn rk-btn--dark rk-ecom-add-btn"
            onClick={handleAdd}
          >
            <Plus size={15} aria-hidden="true" />
            <span>Add to Bag</span>
          </button>

          <button
            type="button"
            className="rk-ecom-quick-btn"
            onClick={() => onQuickView(product, selectedColor, selectedSize)}
            aria-label={`Quick view ${product.name}`}
            title="Quick View"
          >
            <Eye size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
