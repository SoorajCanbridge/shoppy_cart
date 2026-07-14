import ProductGrid from '../components/Product/ProductGrid';
import Loading from '../components/Common/Loading';
import ErrorMessage from '../components/Common/ErrorMessage';
import { useProducts } from '../hooks/useProducts';
import styles from './HomePage.module.css';

const HomePage = () => {
  const { products, loading, error, reload } = useProducts();

  return (
    <section className={styles.page}>
      <header className={styles.hero}>
        <p className={styles.eyebrow}>Curated everyday goods</p>
        <h1 className={styles.title}>Shop the collection</h1>
        <p className={styles.subtitle}>
          Add products to your cart, then adjust quantity right on the card.
        </p>
      </header>

      {error ? <ErrorMessage message={error} onRetry={reload} /> : null}

      {loading ? (
        <Loading message="Loading products…" />
      ) : products.length === 0 && !error ? (
        <p className={styles.empty}>No products available yet.</p>
      ) : (
        <ProductGrid products={products} />
      )}
    </section>
  );
};

export default HomePage;
