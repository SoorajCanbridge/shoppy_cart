export const calculateLineSubtotal = (price, quantity) => {
  return Number(((Number(price) || 0) * (Number(quantity) || 0)).toFixed(2));
};

export const calculateCartTotals = (items = []) => {
  return items.reduce(
    (acc, item) => {
      const quantity = Number(item.quantity) || 0;
      const price = Number(item.product?.price) || 0;
      const subtotal =
        item.subtotal ?? calculateLineSubtotal(price, quantity);

      acc.subtotal = Number((acc.subtotal + subtotal).toFixed(2));
      acc.totalQuantity += quantity;
      acc.itemCount += 1;
      return acc;
    },
    { subtotal: 0, totalQuantity: 0, itemCount: 0 }
  );
};
