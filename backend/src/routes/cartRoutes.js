const express = require('express');
const validate = require('../middleware/validate');
const cartController = require('../controllers/cartController');
const {
  addToCartValidator,
  updateCartValidator,
  cartIdParam,
} = require('../validators/cartValidators');

const router = express.Router();

router.get('/', cartController.getCart);
router.post('/', addToCartValidator, validate, cartController.addToCart);
router.put('/:id', updateCartValidator, validate, cartController.updateCartItem);
router.delete('/:id', cartIdParam, validate, cartController.removeCartItem);

module.exports = router;
