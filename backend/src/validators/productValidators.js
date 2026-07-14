const { param } = require('express-validator');

const productIdParam = [
  param('id')
    .isMongoId()
    .withMessage('Product id must be a valid MongoDB ObjectId'),
];

module.exports = {
  productIdParam,
};
