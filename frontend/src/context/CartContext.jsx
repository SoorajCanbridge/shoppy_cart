import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import * as cartApi from '../api/cart';
import { calculateCartTotals } from '../utils/calculate';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  const [totals, setTotals] = useState({
    subtotal: 0,
    totalQuantity: 0,
    itemCount: 0,
  });
  const [loading, setLoading] = useState(true);
  const [mutating, setMutating] = useState(false);
  const [error, setError] = useState(null);

  const applyCartData = useCallback((cart) => {
    const nextItems = cart?.items || [];
    setItems(nextItems);
    setTotals(cart?.totals || calculateCartTotals(nextItems));
  }, []);

  const refreshCart = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const cart = await cartApi.fetchCart();
      applyCartData(cart);
    } catch (err) {
      setError(err.message || 'Failed to load cart');
    } finally {
      setLoading(false);
    }
  }, [applyCartData]);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  const runMutation = useCallback(
    async (mutation) => {
      setMutating(true);
      setError(null);

      try {
        await mutation();
        const cart = await cartApi.fetchCart();
        applyCartData(cart);
        return { success: true };
      } catch (err) {
        setError(err.message || 'Cart update failed');
        return { success: false, error: err.message };
      } finally {
        setMutating(false);
      }
    },
    [applyCartData]
  );

  const addItem = useCallback(
    (productId, quantity) =>
      runMutation(() => cartApi.addToCart(productId, quantity)),
    [runMutation]
  );

  const updateItem = useCallback(
    (cartItemId, quantity) =>
      runMutation(() => cartApi.updateCartItem(cartItemId, quantity)),
    [runMutation]
  );

  const removeItem = useCallback(
    (cartItemId) => runMutation(() => cartApi.removeCartItem(cartItemId)),
    [runMutation]
  );

  const clearError = useCallback(() => setError(null), []);

  const value = useMemo(
    () => ({
      items,
      totals,
      loading,
      mutating,
      error,
      refreshCart,
      addItem,
      updateItem,
      removeItem,
      clearError,
    }),
    [
      items,
      totals,
      loading,
      mutating,
      error,
      refreshCart,
      addItem,
      updateItem,
      removeItem,
      clearError,
    ]
  );

  return (
    <CartContext.Provider value={value}>{children}</CartContext.Provider>
  );
};

export const useCartContext = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCartContext must be used within a CartProvider');
  }

  return context;
};
