import styles from './Loading.module.css';

const Loading = ({ message = 'Loading…' }) => {
  return (
    <div className={styles.wrapper} role="status" aria-live="polite">
      <div className={styles.spinner} aria-hidden="true" />
      <p className={styles.message}>{message}</p>
    </div>
  );
};

export default Loading;
