const mongoose = require('mongoose');
const Product = require('../models/Product');
const AppError = require('../utils/AppError');

const getAllProducts = async () => {
  return Product.find().sort({ name: 1 }).lean();
};

const getProductById = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError('Invalid product id', 400);
  }

  const product = await Product.findById(id).lean();

  if (!product) {
    throw new AppError('Product not found', 404);
  }

  return product;
};

module.exports = {
  getAllProducts,
  getProductById,
};
