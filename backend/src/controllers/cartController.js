const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/response');
const cartService = require('../services/cartService');

const getCart = asyncHandler(async (req, res) => {
  const cart = await cartService.getCart();
  return sendSuccess(res, 200, cart);
});

const addToCart = asyncHandler(async (req, res) => {
  const { productId, quantity } = req.body;
  const result = await cartService.addToCart(productId, quantity);
  const statusCode = result.created ? 201 : 200;
  const message = result.created
    ? 'Item added to cart'
    : 'Cart item quantity updated';

  return sendSuccess(res, statusCode, result.item, message);
});

const updateCartItem = asyncHandler(async (req, res) => {
  const item = await cartService.updateCartItem(
    req.params.id,
    req.body.quantity
  );
  return sendSuccess(res, 200, item, 'Cart item updated');
});

const removeCartItem = asyncHandler(async (req, res) => {
  const result = await cartService.removeCartItem(req.params.id);
  return sendSuccess(res, 200, result, 'Cart item removed');
});

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  removeCartItem,
};
