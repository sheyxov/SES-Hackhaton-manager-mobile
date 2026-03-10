require('dotenv').config();
const { connectDB, disconnectDB } = require('./config/database');
const Hackathon = require('./models/Hackathon');
const User = require('./models/User');
const Team = require('./models/Team');

async function testConnection() {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await connectDB();
    console.log('✅ Connected successfully!\n');

    // Test: Get count of hackathons
    const hackathonCount = await Hackathon.countDocuments();
    console.log(`📊 Total Hackathons: ${hackathonCount}`);

    // Test: Get count of users
    const userCount = await User.countDocuments();
    console.log(`👥 Total Users: ${userCount}`);

    // Test: Get count of teams
    const teamCount = await Team.countDocuments();
    console.log(`👫 Total Teams: ${teamCount}`);

    // Test: Fetch first hackathon if exists
    const hackathon = await Hackathon.findOne();
    if (hackathon) {
      console.log(`\n🏆 Sample Hackathon:`);
      console.log(`   Name: ${hackathon.name}`);
      console.log(`   Location: ${hackathon.location}`);
      console.log(`   ID: ${hackathon._id}`);
    } else {
      console.log(`\n📝 No hackathons found. You can create one with the API.`);
    }

    console.log('\n✨ All tests passed! Your MongoDB connection is working.');
  } catch (error) {
    console.error('❌ Test failed:', error.message);
    process.exit(1);
  } finally {
    await disconnectDB();
  }
}

testConnection();
