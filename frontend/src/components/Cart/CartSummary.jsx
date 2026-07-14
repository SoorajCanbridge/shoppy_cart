import { formatCurrency } from '../../utils/format';
import styles from './CartSummary.module.css';

const CartSummary = ({ totals }) => {
  return (
    <aside className={styles.summary}>
      <h2 className={styles.title}>Order summary</h2>

      <dl className={styles.rows}>
        <div className={styles.row}>
          <dt>Items</dt>
          <dd>{totals.itemCount}</dd>
        </div>
        <div className={styles.row}>
          <dt>Total quantity</dt>
          <dd>{totals.totalQuantity}</dd>
        </div>
        <div className={`${styles.row} ${styles.total}`}>
          <dt>Total</dt>
          <dd>{formatCurrency(totals.subtotal)}</dd>
        </div>
      </dl>
    </aside>
  );
};

export default CartSummary;
