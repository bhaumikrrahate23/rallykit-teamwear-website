import { Check, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Toast() {
  const { toast, dismissToast, openCart } = useCart();

  if (!toast) return null;

  return (
    <div className="rk-toast" role="status" aria-live="polite">
      <span className="rk-toast__icon" aria-hidden="true">
        <Check size={15} strokeWidth={2.5} />
      </span>

      <div className="rk-toast__body">
        <p className="rk-toast__title">{toast.message}</p>
        {toast.detail && <p className="rk-toast__detail">{toast.detail}</p>}
      </div>

      <button
        type="button"
        className="rk-toast__bag-btn"
        onClick={() => {
          dismissToast();
          openCart();
        }}
      >
        <ShoppingBag size={13} aria-hidden="true" />
        <span>View Bag</span>
      </button>

      <button
        type="button"
        className="rk-toast__close"
        onClick={dismissToast}
        aria-label="Dismiss notification"
      >
        <X size={14} aria-hidden="true" />
      </button>
    </div>
  );
}
