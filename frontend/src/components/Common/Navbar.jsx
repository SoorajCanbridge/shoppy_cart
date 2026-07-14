import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../../hooks/useCart';
import styles from './Navbar.module.css';

const Navbar = () => {
  const { totals } = useCart();
  const count = totals.itemCount || 0;

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.brand}>
          {/* <span className={styles.mark} aria-hidden="true" /> */}
          <span className={styles.brandText}>Shoppy</span>
        </Link>

        <nav className={styles.nav} aria-label="Primary">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
            end
          >
            Products
          </NavLink>
          <NavLink
            to="/cart"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            Cart
            {count > 0 ? (
              <span className={styles.badge} aria-label={`${count} products in cart`}>
                {count}
              </span>
            ) : null}
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
