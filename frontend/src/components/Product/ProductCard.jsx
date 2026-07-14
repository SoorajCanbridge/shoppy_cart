import { useMemo, useState } from 'react';
import QuantitySelector from './QuantitySelector';
import { useCart } from '../../hooks/useCart';
import { formatCurrency, truncateText } from '../../utils/format';
import styles from './ProductCard.module.css';

const ProductCard = ({ product }) => {
  const { items, mutating, addItem, updateItem, removeItem } = useCart();
  const stock = product.stock ?? 0;
  const outOfStock = stock <= 0;
  const productId = product._id || product.id;

  const cartItem = useMemo(
    () =>
      items.find(
        (item) =>
          String(item.product?.id || item.product?._id) === String(productId)
      ),
    [items, productId]
  );

  const inCart = Boolean(cartItem);
  const quantity = cartItem?.quantity ?? 0;
  const [localError, setLocalError] = useState(null);
  const [pending, setPending] = useState(false);

  const busy = mutating || pending;
  const nearMax = inCart && !outOfStock && quantity >= stock;

  const runCartAction = async (action) => {
    setLocalError(null);
    setPending(true);
    const result = await action();
    setPending(false);

    if (!result?.success) {
      setLocalError(result?.error || 'Could not update cart');
    }

    return result;
  };

  const handleAddToCart = async () => {
    if (outOfStock || busy) return;
    await runCartAction(() => addItem(productId, 1));
  };

  const handleQuantityChange = async (nextQuantity) => {
    if (busy || !cartItem) return;

    if (nextQuantity <= 0) {
      await runCartAction(() => removeItem(cartItem.id));
      return;
    }

    if (nextQuantity === quantity) return;

    await runCartAction(() => updateItem(cartItem.id, nextQuantity));
  };

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className={styles.image}
        />
        {outOfStock ? (
          <span className={styles.soldOut}>Out of stock</span>
        ) : null}
      </div>

      <div className={styles.body}>
        <div className={styles.meta}>
          <h3 className={styles.name}>{product.name}</h3>
          <p className={styles.description}>
            {truncateText(product.description, 110)}
          </p>
        </div>

        <div className={styles.pricing}>
          <span className={styles.price}>{formatCurrency(product.price)}</span>
          <span className={styles.stock}>
            {outOfStock ? 'Unavailable' : `${stock} in stock`}
          </span>
        </div>

        {nearMax ? (
          <p className={styles.warning}>Maximum available stock selected</p>
        ) : null}

        {localError ? <p className={styles.error}>{localError}</p> : null}

        <div className={styles.actions}>
          {inCart ? (
            <div className={styles.qtyWrap}>
              <QuantitySelector
                value={quantity}
                min={0}
                max={stock}
                onChange={handleQuantityChange}
                disabled={busy || outOfStock}
              />
            </div>
          ) : (
            <button
              type="button"
              className={styles.addBtn}
              onClick={handleAddToCart}
              disabled={outOfStock || busy}
            >
              {pending ? 'Adding…' : 'Add to Cart'}
            </button>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
