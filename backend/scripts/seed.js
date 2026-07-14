require('dotenv').config();

const run = async () => {
  if (process.env.USE_MEMORY_DB === 'true') {
    const { startMemoryMongo } = require('../src/config/memoryDb');
    await startMemoryMongo();
  }

  const connectDB = require('../src/config/db');
  const Product = require('../src/models/Product');
  const Cart = require('../src/models/Cart');
  const products = require('./seedData');

  await connectDB();
  await Cart.deleteMany({});
  await Product.deleteMany({});
  const created = await Product.insertMany(products);
  console.log(`Seeded ${created.length} products successfully.`);
  process.exit(0);
};

run().catch((error) => {
  console.error('Seed failed:', error.message);
  process.exit(1);
});
