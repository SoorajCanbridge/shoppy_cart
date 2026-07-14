const mongoose = require('mongoose');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const AppError = require('../utils/AppError');

const formatCartItem = (item) => {
  const product = item.product;
  const price = product?.price ?? 0;
  const quantity = item.quantity;

  return {
    id: item._id,
    quantity,
    subtotal: Number((price * quantity).toFixed(2)),
    product: product
      ? {
          id: product._id,
          name: product.name,
          description: product.description,
          price: product.price,
          stock: product.stock,
          image: product.image,
        }
      : null,
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
  };
};

const calculateTotals = (items) => {
  const totals = items.reduce(
    (acc, item) => {
      acc.subtotal += item.subtotal;
      acc.totalQuantity += item.quantity;
      return acc;
    },
    { subtotal: 0, totalQuantity: 0 }
  );

  return {
    subtotal: Number(totals.subtotal.toFixed(2)),
    totalQuantity: totals.totalQuantity,
    itemCount: items.length,
  };
};

const getCart = async () => {
  const cartItems = await Cart.find()
    .populate('product')
    .sort({ updatedAt: -1 });

  const items = cartItems
    .filter((item) => item.product)
    .map(formatCartItem);

  return {
    items,
    totals: calculateTotals(items),
  };
};

const ensureValidProduct = async (productId) => {
  if (!mongoose.Types.ObjectId.isValid(productId)) {
    throw new AppError('Invalid product id', 400);
  }

  const product = await Product.findById(productId);

  if (!product) {
    throw new AppError('Product not found', 404);
  }

  return product;
};

const assertQuantityWithinStock = (quantity, stock) => {
  if (quantity < 1) {
    throw new AppError('Quantity cannot be below 1', 400);
  }

  if (quantity > stock) {
    throw new AppError(
      `Quantity cannot exceed available stock (${stock})`,
      400
    );
  }
};

const addToCart = async (productId, quantity) => {
  const product = await ensureValidProduct(productId);
  assertQuantityWithinStock(quantity, product.stock);

  let cartItem = await Cart.findOne({ product: productId });
  let created = false;

  if (cartItem) {
    cartItem.quantity = quantity;
    await cartItem.save();
  } else {
    cartItem = await Cart.create({ product: productId, quantity });
    created = true;
  }

  await cartItem.populate('product');

  return {
    item: formatCartItem(cartItem),
    created,
  };
};

const updateCartItem = async (cartItemId, quantity) => {
  if (!mongoose.Types.ObjectId.isValid(cartItemId)) {
    throw new AppError('Invalid cart item id', 400);
  }

  const cartItem = await Cart.findById(cartItemId).populate('product');

  if (!cartItem || !cartItem.product) {
    throw new AppError('Cart item not found', 404);
  }

  assertQuantityWithinStock(quantity, cartItem.product.stock);

  cartItem.quantity = quantity;
  await cartItem.save();
  await cartItem.populate('product');

  return formatCartItem(cartItem);
};

const removeCartItem = async (cartItemId) => {
  if (!mongoose.Types.ObjectId.isValid(cartItemId)) {
    throw new AppError('Invalid cart item id', 400);
  }

  const cartItem = await Cart.findByIdAndDelete(cartItemId);

  if (!cartItem) {
    throw new AppError('Cart item not found', 404);
  }

  return { id: cartItemId };
};

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  removeCartItem,
};
