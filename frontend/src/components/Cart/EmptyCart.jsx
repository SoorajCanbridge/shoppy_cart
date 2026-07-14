import { Link } from 'react-router-dom';
import styles from './EmptyCart.module.css';

const EmptyCart = () => {
  return (
    <div className={styles.empty}>
      <h2 className={styles.title}>Your cart is empty</h2>
      <p className={styles.copy}>
        Browse the catalog and add products to get started.
      </p>
      <Link to="/" className={styles.cta}>
        Continue shopping
      </Link>
    </div>
  );
};

export default EmptyCart;
