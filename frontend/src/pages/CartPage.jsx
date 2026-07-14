import CartList from '../components/Cart/CartList';
import CartSummary from '../components/Cart/CartSummary';
import EmptyCart from '../components/Cart/EmptyCart';
import Loading from '../components/Common/Loading';
import ErrorMessage from '../components/Common/ErrorMessage';
import { useCart } from '../hooks/useCart';
import styles from './CartPage.module.css';

const CartPage = () => {
  const {
    items,
    totals,
    loading,
    mutating,
    error,
    refreshCart,
    updateItem,
    removeItem,
    clearError,
  } = useCart();

  if (loading) {
    return <Loading message="Loading cart…" />;
  }

  const isEmpty = items.length === 0;

  return (
    <section className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Your cart</h1>
        {!isEmpty ? (
          <p className={styles.subtitle}>
            {totals.totalQuantity} item{totals.totalQuantity === 1 ? '' : 's'} in
            your cart
          </p>
        ) : null}
      </header>

      {error ? (
        <ErrorMessage
          message={error}
          onRetry={() => {
            clearError();
            refreshCart();
          }}
        />
      ) : null}

      {isEmpty ? (
        <EmptyCart />
      ) : (
        <div className={styles.layout}>
          <CartList
            items={items}
            onUpdate={updateItem}
            onRemove={removeItem}
            busy={mutating}
          />
          <CartSummary totals={totals} />
        </div>
      )}
    </section>
  );
};

export default CartPage;
