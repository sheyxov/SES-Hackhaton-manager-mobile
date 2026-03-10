# MongoDB Connection Setup Guide with Mongoose

## Overview
Your Node.js/Expo backend is now configured to use MongoDB Atlas with Mongoose ODM (Object Data Modeling).

## What's Been Set Up

### 1. **Mongoose Configuration** (`backend/config/database.js`)
- Centralized database connection management
- Connection pooling and error handling
- Functions: `connectDB()` and `disconnectDB()`

### 2. **Mongoose Models** (`backend/models/`)
The following models are defined with proper schema validation:

#### Hackathon (`backend/models/Hackathon.js`)
- name (required, string)
- description (optional)
- location (required)
- start_date (required, date)
- end_date (required, date)
- latitude/longitude (for geolocation)
- icon_url (emoji or image URL)
- Automatic timestamps (createdAt, updatedAt)

#### Team (`backend/models/Team.js`)
- name (required)
- description (optional)
- members (array of User references)
- hackathon_id (reference to Hackathon)
- status (active, completed, disbanded)
- Automatic timestamps

#### Startup (`backend/models/Startup.js`)
- name (required)
- description (optional)
- founder_id (reference to User)
- website (optional)
- industry (optional)
- status (idea, development, launched, acquired)
- Automatic timestamps

#### User (`backend/models/User.js`)
- name (required)
- email (required, unique, indexed)
- phone (optional)
- bio (optional)
- avatar_url (optional)
- role (participant, mentor, organizer, sponsor)
- skills (array of strings)
- Automatic timestamps

#### ITHub (`backend/models/ITHub.js`)
- name (required)
- description (optional)
- location (required)
- contact_email (optional)
- phone (optional)
- latitude/longitude (geolocation)
- Automatic timestamps

### 3. **API Endpoints** (Updated in `backend/server.js`)
All endpoints now use Mongoose with automatic validation:

```
GET /health                      - Health check
GET /api/hackathons              - Fetch all hackathons
GET /api/hackathons/:id          - Fetch specific hackathon
GET /api/teams                   - Fetch all teams (with populated members)
GET /api/startups                - Fetch all startups (with populated founder)
GET /api/it-hubs                 - Fetch all IT hubs
```

## Connection String
```
mongodb+srv://12535_db_user:u3LuRzXk9yYziGuG@cluster0.zqjzh1y.mongodb.net/hackathon_db?retryWrites=true&w=majority
```

## Environment Variables
The `.env` file in your backend folder contains:
```
MONGO_URI=mongodb+srv://12535_db_user:u3LuRzXk9yYziGuG@cluster0.zqjzh1y.mongodb.net/hackathon_db?retryWrites=true&w=majority
PORT=3000
```

## Running the Backend Server

### Start Development Server
```bash
cd backend
npm run dev
# or
npm start
```

Expected output:
```
✅ Mongoose connected to MongoDB
🚀 Backend server running on http://localhost:3000
📝 API endpoints:
   GET /health - Health check
   GET /api/hackathons - All hackathons
   GET /api/hackathons/:id - Single hackathon
   GET /api/teams - All teams
   GET /api/startups - All startups
   GET /api/it-hubs - All IT hubs
```

## Creating Data in Mongoose

### Example: Create a Hackathon
```javascript
const Hackathon = require('./models/Hackathon');

async function createHackathon() {
  try {
    const hackathon = new Hackathon({
      name: 'Tech Innovation 2026',
      description: 'Build the future with us',
      location: 'San Francisco, CA',
      start_date: new Date('2026-04-01'),
      end_date: new Date('2026-04-03'),
      latitude: 37.7749,
      longitude: -122.4194,
      icon_url: '🚀'
    });
    
    await hackathon.save();
    console.log('Hackathon created:', hackathon);
  } catch (error) {
    console.error('Error creating hackathon:', error);
  }
}
```

### Example: Create a User
```javascript
const User = require('./models/User');

async function createUser() {
  try {
    const user = new User({
      name: 'John Developer',
      email: 'john@example.com',
      phone: '+1-555-0123',
      bio: 'Passionate full-stack developer',
      role: 'participant',
      skills: ['JavaScript', 'React', 'Node.js', 'MongoDB']
    });
    
    await user.save();
    console.log('User created:', user);
  } catch (error) {
    console.error('Error creating user:', error);
  }
}
```

## Querying Data with Mongoose

### Find All Documents
```javascript
const hackathons = await Hackathon.find();
const teams = await Team.find().populate('members hackathon_id');
```

### Find By ID
```javascript
const hackathon = await Hackathon.findById(id);
```

### Find with Conditions
```javascript
const activeTeams = await Team.find({ status: 'active' });
const organizers = await User.find({ role: 'organizer' });
```

### Update Document
```javascript
await Hackathon.findByIdAndUpdate(id, { description: 'New description' });
```

### Delete Document
```javascript
await Hackathon.findByIdAndDelete(id);
```

## Key Mongoose Features You're Using

1. **Schema Validation**: Automatic type checking and required fields
2. **Relationships**: Reference fields for linking collections
3. **Timestamps**: Automatic `createdAt` and `updatedAt` fields
4. **Population**: Automatic resolution of references (like JOIN in SQL)
5. **Error Handling**: Built-in validation errors
6. **Indexing**: Automatic indexing on unique fields (email, etc.)

## Next Steps

1. **Add Authentication Routes** - POST endpoints for user registration/login
2. **Add Create/Update/Delete Routes** - POST, PUT, DELETE endpoints for all models
3. **Add Middleware** - Authentication, error handling, logging
4. **Add Validation** - Input validation with libraries like `joi` or `celebrate`
5. **Add Pagination** - For large result sets

## Troubleshooting

### Connection Issues
- Ensure your MongoDB Atlas IP whitelist includes your current IP
- Check that your connection string is correct (especially the password)
- Verify the database `hackathon_db` exists in your cluster

### Model Errors
- Check that all required fields are provided when creating documents
- Ensure referenced IDs are valid MongoDB ObjectIds

### Port Issues
- If port 3000 is already in use, set `PORT=3001` in `.env`

## Files Created/Modified

✅ **Created:**
- `backend/config/database.js` - Mongoose connection config
- `backend/models/Hackathon.js` - Hackathon schema
- `backend/models/Team.js` - Team schema
- `backend/models/Startup.js` - Startup schema
- `backend/models/User.js` - User schema
- `backend/models/ITHub.js` - ITHub schema
- `MONGOOSE_SETUP.md` - This setup guide

✅ **Modified:**
- `backend/server.js` - Updated to use Mongoose instead of native MongoDB driver
- `backend/package.json` - Added mongoose dependency

## Support

For more information:
- [Mongoose Documentation](https://mongoosejs.com/)
- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com/)
- [MongoDB Query Language](https://www.mongodb.com/docs/manual/reference/operator/query/)
