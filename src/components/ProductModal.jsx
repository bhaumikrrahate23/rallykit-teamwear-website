import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, Plus, X } from 'lucide-react';
import { SHIPPING_FEE, formatPrice } from '../data/products';
import { useCart } from '../context/CartContext';

export default function ProductModal({
  product,
  initialColor,
  initialSize,
  onClose,
}) {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [selectedSize, setSelectedSize] = useState(
    initialSize || (product.sizes.includes('M') ? 'M' : product.sizes[0])
  );
  const [selectedColor, setSelectedColor] = useState(
    initialColor || product.colors[0].name
  );

  useEffect(() => {
    setSelectedSize(
      initialSize || (product.sizes.includes('M') ? 'M' : product.sizes[0])
    );
    setSelectedColor(initialColor || product.colors[0].name);
  }, [product, initialColor, initialSize]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const handleAddToBag = () => {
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
    onClose();
  };

  const handleInquire = () => {
    onClose();
    const params = new URLSearchParams({
      product: product.name,
      color: selectedColor,
      size: selectedSize,
    });
    navigate(`/contact?${params.toString()}`, {
      state: {
        prefill: {
          productType: product.name,
          preferredColors: selectedColor,
          kitDetails: `Interested in ${product.name} (sample fit ${selectedSize}, colourway ${selectedColor}). Please share crest & numbering options.`,
        },
      },
    });
  };

  const imgClass = [
    'rk-modal__img',
    product.imageMode === 'contain' ? 'rk-modal__img--contain' : '',
    product.imageMode === 'blend' ? 'rk-card__img--blend' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className="rk-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="rk-modal">
        <div className="rk-modal__media">
          <span className="rk-card__num">{product.number}</span>
          <img
            src={product.image}
            alt={`${product.name} — ${product.category}`}
            className={imgClass}
          />
        </div>

        <div className="rk-modal__body">
          <div className="rk-modal__top">
            <div>
              <p className="rk-eyebrow rk-eyebrow--dark" style={{ marginBottom: '0.35rem' }}>
                {product.category}
              </p>
              <h3 id="modal-product-title" className="rk-modal__title">
                {product.name}
              </h3>
              <p className="rk-modal__price">
                {formatPrice(product.price)}{' '}
                <span>(+{formatPrice(SHIPPING_FEE)} flat shipping)</span>
              </p>
            </div>

            <button
              type="button"
              className="rk-modal__close"
              onClick={onClose}
              aria-label="Close product details"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <p className="rk-modal__desc">{product.shortDesc}</p>
          <p className="rk-modal__desc" style={{ fontSize: '0.86rem' }}>
            {product.details}
          </p>

          <div>
            <span className="rk-modal__group-label">Available Sizes</span>
            <div className="rk-chip-row" role="group" aria-label="Select size">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  className={`rk-size-chip ${
                    selectedSize === size ? 'rk-size-chip--active' : ''
                  }`}
                  aria-pressed={selectedSize === size}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="rk-modal__group-label">Base Colourways</span>
            <div className="rk-chip-row" role="group" aria-label="Select colourway">
              {product.colors.map((color) => (
                <button
                  key={color.name}
                  type="button"
                  className={`rk-swatch-btn ${
                    selectedColor === color.name ? 'rk-swatch-btn--active' : ''
                  }`}
                  aria-pressed={selectedColor === color.name}
                  onClick={() => setSelectedColor(color.name)}
                >
                  <span
                    className="rk-swatch-dot"
                    style={{ backgroundColor: color.hex }}
                    aria-hidden="true"
                  />
                  <span>{color.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="rk-modal__actions">
            <button
              type="button"
              className="rk-btn rk-btn--lime"
              onClick={handleAddToBag}
            >
              <Plus size={15} aria-hidden="true" />
              <span>Add to Bag — {formatPrice(product.price)}</span>
            </button>

            <button
              type="button"
              className="rk-btn rk-btn--outline-dark"
              onClick={handleInquire}
            >
              <span>Inquire About This Product</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
