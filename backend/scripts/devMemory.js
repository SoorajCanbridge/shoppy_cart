require('dotenv').config();

/**
 * Boots the API with an in-memory MongoDB and seeded catalog.
 * Prefer a real MongoDB instance for normal development (see README).
 */
const bootstrap = async () => {
  const { startMemoryMongo } = require('../src/config/memoryDb');
  await startMemoryMongo();

  const connectDB = require('../src/config/db');
  const Product = require('../src/models/Product');
  const Cart = require('../src/models/Cart');
  const products = require('./seedData');

  await connectDB();
  await Cart.deleteMany({});
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log(`Seeded ${products.length} products into memory DB.`);

  const express = require('express');
  const cors = require('cors');
  const productRoutes = require('../src/routes/productRoutes');
  const cartRoutes = require('../src/routes/cartRoutes');
  const { notFoundHandler, errorHandler } = require('../src/middleware/errorHandler');
  const { sendSuccess } = require('../src/utils/response');

  const app = express();
  const PORT = process.env.PORT || 5000;

  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  app.get('/api/health', (req, res) => {
    return sendSuccess(
      res,
      200,
      { status: 'ok', mode: 'memory' },
      'API is healthy'
    );
  });

  app.use('/api/products', productRoutes);
  app.use('/api/cart', cartRoutes);
  app.use(notFoundHandler);
  app.use(errorHandler);

  app.listen(PORT, () => {
    console.log(`Server running (memory DB) on http://localhost:${PORT}`);
  });
};

bootstrap().catch((error) => {
  console.error('Bootstrap failed:', error);
  process.exit(1);
});
