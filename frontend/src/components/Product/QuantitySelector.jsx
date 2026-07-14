import styles from './QuantitySelector.module.css';

const QuantitySelector = ({
  value,
  min = 1,
  max,
  onChange,
  disabled = false,
  size = 'md',
}) => {
  const atMin = value <= min;
  const atMax = typeof max === 'number' && value >= max;

  const decrease = () => {
    if (!disabled && !atMin) {
      onChange(value - 1);
    }
  };

  const increase = () => {
    if (!disabled && !atMax) {
      onChange(value + 1);
    }
  };

  return (
    <div
      className={`${styles.selector} ${size === 'sm' ? styles.sm : ''}`}
      role="group"
      aria-label="Quantity"
    >
      <button
        type="button"
        className={styles.btn}
        onClick={decrease}
        disabled={disabled || atMin}
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span className={styles.value} aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className={styles.btn}
        onClick={increase}
        disabled={disabled || atMax}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
};

export default QuantitySelector;
