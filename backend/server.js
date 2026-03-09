require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { MongoClient } = require('mongodb');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb+srv://12535_db_user:u3LuRzXk9yYziGuG@cluster0.zqjzh1y.mongodb.net/hackathon_db?retryWrites=true&w=majority';

app.use(cors());
app.use(express.json());

let mongoClient;

// Initialize MongoDB connection
async function connectMongo() {
  if (mongoClient) return mongoClient;
  
  try {
    mongoClient = new MongoClient(MONGO_URI);
    await mongoClient.connect();
    console.log('✅ Connected to MongoDB');
    return mongoClient;
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    throw error;
  }
}

// Get MongoDB database
function getDb() {
  if (!mongoClient) {
    throw new Error('MongoDB not connected');
  }
  return mongoClient.db('hackathon_db');
}

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Get all hackathons
app.get('/api/hackathons', async (req, res) => {
  try {
    const db = getDb();
    const hackathons = await db.collection('hackathons').find({}).toArray();
    res.json({
      success: true,
      data: hackathons.map(h => ({
        id: h._id?.toString() || h.id,
        name: h.name || 'Hackathon',
        description: h.description || '',
        location: h.location || '',
        start_date: h.start_date,
        end_date: h.end_date,
        latitude: h.latitude,
        longitude: h.longitude,
        icon_url: h.icon_url || '🏆',
        ...h
      }))
    });
  } catch (error) {
    console.error('Error fetching hackathons:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get single hackathon by ID
app.get('/api/hackathons/:id', async (req, res) => {
  try {
    const db = getDb();
    const { ObjectId } = require('mongodb');
    
    let hackathon;
    try {
      hackathon = await db.collection('hackathons').findOne({
        _id: new ObjectId(req.params.id)
      });
    } catch {
      hackathon = await db.collection('hackathons').findOne({
        id: req.params.id
      });
    }
    
    if (!hackathon) {
      return res.status(404).json({
        success: false,
        error: 'Hackathon not found'
      });
    }
    
    res.json({
      success: true,
      data: {
        id: hackathon._id?.toString() || hackathon.id,
        ...hackathon
      }
    });
  } catch (error) {
    console.error('Error fetching hackathon:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get all teams
app.get('/api/teams', async (req, res) => {
  try {
    const db = getDb();
    const teams = await db.collection('teams').find({}).toArray();
    res.json({
      success: true,
      data: teams
    });
  } catch (error) {
    console.error('Error fetching teams:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get all startups
app.get('/api/startups', async (req, res) => {
  try {
    const db = getDb();
    const startups = await db.collection('startups').find({}).toArray();
    res.json({
      success: true,
      data: startups
    });
  } catch (error) {
    console.error('Error fetching startups:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get all IT hubs
app.get('/api/it-hubs', async (req, res) => {
  try {
    const db = getDb();
    const hubs = await db.collection('it_hubs').find({}).toArray();
    res.json({
      success: true,
      data: hubs
    });
  } catch (error) {
    console.error('Error fetching IT hubs:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Start server
async function startServer() {
  try {
    await connectMongo();
    app.listen(PORT, () => {
      console.log(`🚀 Backend server running on http://localhost:${PORT}`);
      console.log(`📝 API endpoints:`);
      console.log(`   GET /health - Health check`);
      console.log(`   GET /api/hackathons - All hackathons`);
      console.log(`   GET /api/hackathons/:id - Single hackathon`);
      console.log(`   GET /api/teams - All teams`);
      console.log(`   GET /api/startups - All startups`);
      console.log(`   GET /api/it-hubs - All IT hubs`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n📴 Shutting down...');
  if (mongoClient) {
    await mongoClient.close();
    console.log('✅ MongoDB connection closed');
  }
  process.exit(0);
});
