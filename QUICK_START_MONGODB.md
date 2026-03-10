# Quick Start: MongoDB Integration

## 🎯 Goal
Mobile app connects to backend API which connects to MongoDB Atlas. No more SQLite.

## ⚠️ Problem Discovered
When testing, backend cannot connect to MongoDB Atlas because your IP address is not whitelisted.

## 🔧 Fix in 5 Steps

### Step 1: Check Your Public IP
```bash
curl ifconfig.me
```
Note this IP address (e.g., `203.0.113.45`)

### Step 2: Add IP to MongoDB Atlas Whitelist
1. Go to: https://cloud.mongodb.com
2. Login to your MongoDB account
3. Click on "Cluster0"
4. Click "Security" → "Network Access" 
5. Click "ADD IP ADDRESS" button
6. Enter your IP: `203.0.113.45/32` (replace with your IP)
7. Click "CONFIRM"
8. **Wait 1-2 minutes** for the whitelist to update

### Step 3: Start Backend Server
```bash
cd backend
npm start
```

**Expected output:**
```
[dotenv] injecting env from .env
✅ Mongoose connected to MongoDB
🚀 Backend server running on http://localhost:3000
   GET /health - Health check
   GET /api/hackathons - All hackathons
   GET /api/teams - All teams
   GET /api/startups - All startups
   GET /api/it-hubs - All IT hubs
```

### Step 4: Verify API Works
In another terminal:
```bash
# Test health check
curl http://localhost:3000/health

# Test API endpoint
curl http://localhost:3000/api/hackathons
```

**Expected response:**
```json
{
  "success": true,
  "data": []
}
```

### Step 5: Start Mobile App
In another terminal:
```bash
npm start
```
Press `i` for iOS or `a` for Android simulator.

## ✅ Success Indicators

**Backend should print:**
- ✅ "✅ Mongoose connected to MongoDB"
- ✅ "🚀 Backend server running"

**Mobile app should:**
- ✅ Load without error
- ✅ Display data from MongoDB (if any exists)
- ✅ **NOT show** "SQLite fallback" message

## ❌ If Something Goes Wrong

### Backend won't connect to MongoDB
```
❌ MongoDB connection error: Could not connect to any servers
```
**Solution:** Add your IP to MongoDB Atlas whitelist (Step 2 above)

### Mobile app can't reach backend
```
Failed to fetch hackathons from MongoDB: 
Backend API not available. Make sure backend server is running on http://localhost:3000
```
**Solution:** Start backend with `cd backend && npm start`

### Takes forever then fails
This is normal - 10 second timeout waiting for API response. If API doesn't respond, it fails instead of falling back to SQLite.

## 📋 MongoDB Configuration

**Backend .env** (`backend/.env`):
```
MONGO_URI=mongodb+srv://12535_db_user:u3LuRzXk9yYziGuG@cluster0.zqjzh1y.mongodb.net/hackathon_db?retryWrites=true&w=majority
PORT=3000
```

**Mobile .env** (`.env`):
```
EXPO_PUBLIC_API_URL=http://localhost:3000
```

## 🔄 Data Flow

```
1. You run "npm start" in mobile folder
2. Mobile app starts and tries to fetch hackathons
3. Mobile app calls: GET http://localhost:3000/api/hackathons
4. Backend receives request
5. Backend connects to MongoDB Atlas using credentials
6. MongoDB returns data from 'hackathon_db' database
7. Backend sends data to mobile app
8. Mobile app displays data
```

## ✨ What Changed

✅ **Removed SQLite** - No more local database fallback
✅ **MongoDB Only** - All data from MongoDB Atlas
✅ **Better Errors** - Clear messages when backend unavailable
✅ **Backend Required** - Must run backend for app to work

## 🎬 Next Actions

1. **TODAY**: Add your IP to MongoDB Atlas → restart backend → test mobile app
2. **IF STUCK**: Check that backend is running and MongoDB connection works
3. **TESTING**: If no data shows, add sample data to MongoDB
4. **PRODUCTION**: Use environment-based IP whitelist configuration

---

**Note**: Once MongoDB is working, you can close SQLite-related code (it's no longer used). The app only uses the backend API.
