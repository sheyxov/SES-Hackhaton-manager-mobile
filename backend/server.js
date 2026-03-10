require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { connectDB, disconnectDB } = require('./config/database');

// Import models
const Hackathon = require('./models/Hackathon');
const Team = require('./models/Team');
const Startup = require('./models/Startup');
const ITHub = require('./models/ITHub');
const User = require('./models/User');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Get all hackathons
app.get('/api/hackathons', async (req, res) => {
  try {
    const hackathons = await Hackathon.find();
    res.json({
      success: true,
      data: hackathons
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
    const hackathon = await Hackathon.findById(req.params.id);
    
    if (!hackathon) {
      return res.status(404).json({
        success: false,
        error: 'Hackathon not found'
      });
    }
    
    res.json({
      success: true,
      data: hackathon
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
    const teams = await Team.find().populate('members hackathon_id');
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
    const startups = await Startup.find().populate('founder_id');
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
    const hubs = await ITHub.find();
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
    await connectDB();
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
  await disconnectDB();
  process.exit(0);
});
