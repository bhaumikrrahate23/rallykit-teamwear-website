import { ArrowUpRight } from 'lucide-react';

export default function ProductCard({ product, onSelect }) {
  const imageClass = [
    'rk-card__img',
    product.imageMode === 'contain' ? 'rk-card__img--contain' : '',
    product.imageMode === 'blend' ? 'rk-card__img--blend' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type="button"
      className="rk-card"
      onClick={() => onSelect(product)}
      aria-label={`Inspect ${product.name} in ${product.category}`}
    >
      <div className="rk-card__media">
        <span className="rk-card__num">{product.number}</span>
        <img
          src={product.image}
          alt={`${product.name} — RALLYKIT ${product.category}`}
          className={imageClass}
          loading="lazy"
        />
      </div>

      <div className="rk-card__footer">
        <div>
          <h3 className="rk-card__name">{product.name}</h3>
          <p className="rk-card__cat">{product.category}</p>
        </div>

        <span className="rk-card__arrow" aria-hidden="true">
          <ArrowUpRight size={15} />
        </span>
      </div>
    </button>
  );
}
