require('dotenv').config();
const mongoose = require('mongoose');

console.log('Testing MongoDB connection with URI:', process.env.MONGO_URI.substring(0, 50) + '...');

const connectWithTimeout = async () => {
  try {
    console.log('Attempting to connect...');
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 5000,
    });
    console.log('✅ Connected!');
    console.log('Databases available:', conn.connection.db.databaseName);
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
    process.exit(1);
  }
};

connectWithTimeout();
