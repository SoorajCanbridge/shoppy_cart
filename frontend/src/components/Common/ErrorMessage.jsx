import styles from './ErrorMessage.module.css';

const ErrorMessage = ({ message, onRetry }) => {
  if (!message) return null;

  return (
    <div className={styles.banner} role="alert">
      <p className={styles.text}>{message}</p>
      {onRetry ? (
        <button type="button" className={styles.retry} onClick={onRetry}>
          Try again
        </button>
      ) : null}
    </div>
  );
};

export default ErrorMessage;
