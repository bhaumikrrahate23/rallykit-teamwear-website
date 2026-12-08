import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatPrice } from '../data/products';
import { useCart } from '../context/CartContext';
import JerseyPreview from './JerseyPreview';

export default function CartDrawer() {
  const navigate = useNavigate();
  const {
    items,
    itemCount,
    subtotal,
    shipping,
    total,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
  } = useCart();

  useEffect(() => {
    if (!isCartOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeCart();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  const handleBrowse = (sectionId) => {
    closeCart();
    navigate('/', { state: { scrollTo: sectionId } });
  };

  return (
    <div
      className="rk-drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          closeCart();
        }
      }}
    >
      <aside className="rk-drawer">
        <div className="rk-drawer__header">
          <div>
            <p className="rk-eyebrow rk-eyebrow--dark" style={{ marginBottom: '0.2rem' }}>
              <span className="rk-hero__dot" aria-hidden="true" />
              <span>ORDER SUMMARY</span>
            </p>
            <h2 id="cart-drawer-title" className="rk-drawer__title">
              Your Bag ({itemCount} {itemCount === 1 ? 'item' : 'items'})
            </h2>
          </div>

          <button
            type="button"
            className="rk-modal__close"
            onClick={closeCart}
            aria-label="Close shopping bag"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="rk-drawer__body">
          {items.length === 0 ? (
            <div className="rk-drawer__empty">
              <div className="rk-drawer__empty-icon" aria-hidden="true">
                <ShoppingBag size={26} />
              </div>
              <h3 className="rk-drawer__empty-title">Your bag is currently empty</h3>
              <p className="rk-drawer__empty-desc">
                Explore the Starting Lineup or design a custom matchday jersey for your squad.
              </p>
              <div className="rk-drawer__empty-actions">
                <button
                  type="button"
                  className="rk-btn rk-btn--dark"
                  onClick={() => handleBrowse('collection')}
                >
                  <span>Browse Collection</span>
                </button>
                <button
                  type="button"
                  className="rk-btn rk-btn--lime"
                  onClick={() => handleBrowse('jersey-designer')}
                >
                  <span>Design Custom Jersey</span>
                </button>
              </div>
            </div>
          ) : (
            <ul className="rk-cart-list">
              {items.map((item) => (
                <li key={item.key} className="rk-cart-item">
                  <div className="rk-cart-item__thumb">
                    {item.isCustom && item.customConfig ? (
                      <JerseyPreview
                        styleId={item.customConfig.styleId}
                        colorCombo={item.customConfig.colorCombo}
                        teamName={item.customConfig.teamName}
                        playerName={item.customConfig.playerName}
                        jerseyNumber={item.customConfig.jerseyNumber}
                        side="front"
                        compact
                      />
                    ) : (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="rk-cart-item__img"
                      />
                    )}
                  </div>

                  <div className="rk-cart-item__info">
                    <div className="rk-cart-item__top">
                      <h3 className="rk-cart-item__name">{item.name}</h3>
                      <button
                        type="button"
                        className="rk-cart-item__remove"
                        onClick={() => removeFromCart(item.key)}
                        aria-label={`Remove ${item.name} from bag`}
                      >
                        <Trash2 size={15} aria-hidden="true" />
                      </button>
                    </div>

                    <p className="rk-cart-item__meta">
                      Size: {item.size} · {item.color}
                    </p>

                    {item.isCustom && item.customConfig && (
                      <p className="rk-cart-item__custom">
                        {[
                          item.customConfig.teamName
                            ? `Team: ${item.customConfig.teamName}`
                            : null,
                          item.customConfig.playerName
                            ? `Name: ${item.customConfig.playerName}`
                            : null,
                          item.customConfig.jerseyNumber
                            ? `#${item.customConfig.jerseyNumber}`
                            : null,
                        ]
                          .filter(Boolean)
                          .join(' · ') || 'No text print'}
                      </p>
                    )}

                    <div className="rk-cart-item__bottom">
                      <div className="rk-qty-stepper" aria-label={`Quantity for ${item.name}`}>
                        <button
                          type="button"
                          className="rk-qty-btn"
                          onClick={() => updateQuantity(item.key, -1)}
                          disabled={item.quantity <= 1}
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          <Minus size={13} aria-hidden="true" />
                        </button>
                        <span className="rk-qty-val">{item.quantity}</span>
                        <button
                          type="button"
                          className="rk-qty-btn"
                          onClick={() => updateQuantity(item.key, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          <Plus size={13} aria-hidden="true" />
                        </button>
                      </div>

                      <div className="rk-cart-item__pricing">
                        <span className="rk-cart-item__price">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                        {item.quantity > 1 && (
                          <span className="rk-cart-item__unit">
                            {formatPrice(item.price)} each
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="rk-drawer__footer">
            <div className="rk-drawer__totals">
              <div className="rk-drawer__row">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="rk-drawer__row">
                <span>Shipping</span>
                <span>{formatPrice(shipping)}</span>
              </div>
              <div className="rk-drawer__row rk-drawer__row--total">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            <button
              type="button"
              className="rk-btn rk-btn--lime rk-drawer__checkout"
              onClick={handleCheckout}
            >
              <span>Proceed to Checkout / Send Inquiry</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="rk-btn rk-btn--outline-dark rk-drawer__continue"
              onClick={closeCart}
            >
              <span>Continue Shopping</span>
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
