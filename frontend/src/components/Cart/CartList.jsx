import CartItem from './CartItem';
import styles from './CartList.module.css';

const CartList = ({ items, onUpdate, onRemove, busy }) => {
  return (
    <div className={styles.list}>
      {items.map((item) => (
        <CartItem
          key={item.id}
          item={item}
          onUpdate={onUpdate}
          onRemove={onRemove}
          busy={busy}
        />
      ))}
    </div>
  );
};

export default CartList;
