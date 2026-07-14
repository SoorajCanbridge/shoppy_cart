const { MongoMemoryServer } = require('mongodb-memory-server');

let memoryServer = null;

const startMemoryMongo = async () => {
  memoryServer = await MongoMemoryServer.create();
  const uri = memoryServer.getUri('shopping_cart');
  process.env.MONGODB_URI = uri;
  console.log('In-memory MongoDB started');
  return uri;
};

const stopMemoryMongo = async () => {
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
};

module.exports = {
  startMemoryMongo,
  stopMemoryMongo,
};
