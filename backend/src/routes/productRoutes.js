const express = require('express');
const validate = require('../middleware/validate');
const productController = require('../controllers/productController');
const { productIdParam } = require('../validators/productValidators');

const router = express.Router();

router.get('/', productController.getProducts);
router.get('/:id', productIdParam, validate, productController.getProduct);

module.exports = router;
