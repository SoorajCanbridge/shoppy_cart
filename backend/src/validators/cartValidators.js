const { body, param } = require('express-validator');

const addToCartValidator = [
  body('productId')
    .notEmpty()
    .withMessage('productId is required')
    .isMongoId()
    .withMessage('productId must be a valid MongoDB ObjectId'),
  body('quantity')
    .notEmpty()
    .withMessage('quantity is required')
    .isInt({ min: 1 })
    .withMessage('quantity must be an integer of at least 1')
    .toInt(),
];

const updateCartValidator = [
  param('id')
    .isMongoId()
    .withMessage('Cart item id must be a valid MongoDB ObjectId'),
  body('quantity')
    .notEmpty()
    .withMessage('quantity is required')
    .isInt({ min: 1 })
    .withMessage('quantity must be an integer of at least 1')
    .toInt(),
];

const cartIdParam = [
  param('id')
    .isMongoId()
    .withMessage('Cart item id must be a valid MongoDB ObjectId'),
];

module.exports = {
  addToCartValidator,
  updateCartValidator,
  cartIdParam,
};
