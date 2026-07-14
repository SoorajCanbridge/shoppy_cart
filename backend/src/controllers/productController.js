const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/response');
const productService = require('../services/productService');

const getProducts = asyncHandler(async (req, res) => {
  const products = await productService.getAllProducts();
  return sendSuccess(res, 200, products);
});

const getProduct = asyncHandler(async (req, res) => {
  const product = await productService.getProductById(req.params.id);
  return sendSuccess(res, 200, product);
});

module.exports = {
  getProducts,
  getProduct,
};
