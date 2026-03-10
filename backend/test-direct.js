require('dotenv').config();
const mongoose = require('mongoose');

console.log('🔌 Testing direct MongoDB connection...');
console.log('URI:', process.env.MONGO_URI.substring(0, 50) + '...');

const connect = async () => {
  try {
    console.log('Attempting connection with 15s timeout...');
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 15000,
      socketTimeoutMS: 15000,
      connectTimeoutMS: 15000,
    });
    console.log('✅ Connected!');
    
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log('📚 Collections found:');
    collections.forEach(c => console.log(`   - ${c.name}`));
    
    await mongoose.disconnect();
    console.log('✅ Disconnected');
    process.exit(0);
  } catch (err) {
    console.error('❌ Error:', err.message);
    process.exit(1);
  }
};

connect();
