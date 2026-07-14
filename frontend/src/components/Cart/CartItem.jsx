import { useState } from 'react';
import QuantitySelector from '../Product/QuantitySelector';
import { formatCurrency } from '../../utils/format';
import { calculateLineSubtotal } from '../../utils/calculate';
import styles from './CartItem.module.css';

const CartItem = ({ item, onUpdate, onRemove, busy }) => {
  const product = item.product || {};
  const stock = product.stock ?? 0;
  const [updating, setUpdating] = useState(false);
  const [localError, setLocalError] = useState(null);

  const subtotal =
    item.subtotal ?? calculateLineSubtotal(product.price, item.quantity);
  const nearMax = item.quantity >= stock;

  const handleQuantityChange = async (nextQuantity) => {
    if (busy || updating || nextQuantity === item.quantity) return;

    setLocalError(null);
    setUpdating(true);
    const result = await onUpdate(item.id, nextQuantity);
    setUpdating(false);

    if (!result?.success) {
      setLocalError(result?.error || 'Could not update quantity');
    }
  };

  const handleRemove = async () => {
    if (busy || updating) return;

    setLocalError(null);
    setUpdating(true);
    const result = await onRemove(item.id);
    setUpdating(false);

    if (!result?.success) {
      setLocalError(result?.error || 'Could not remove item');
    }
  };

  return (
    <article className={styles.item}>
      <img
        src={product.image}
        alt={product.name}
        className={styles.image}
      />

      <div className={styles.details}>
        <div className={styles.top}>
          <div>
            <h3 className={styles.name}>{product.name}</h3>
            <p className={styles.unit}>{formatCurrency(product.price)} each</p>
          </div>
          <p className={styles.subtotal}>{formatCurrency(subtotal)}</p>
        </div>

        <div className={styles.controls}>
          <QuantitySelector
            value={item.quantity}
            min={1}
            max={stock}
            onChange={handleQuantityChange}
            disabled={busy || updating}
            size="sm"
          />
          <button
            type="button"
            className={styles.remove}
            onClick={handleRemove}
            disabled={busy || updating}
          >
            Remove
          </button>
        </div>

        {nearMax ? (
          <p className={styles.warning}>At maximum available stock</p>
        ) : null}

        {localError ? <p className={styles.error}>{localError}</p> : null}
      </div>
    </article>
  );
};

export default CartItem;
