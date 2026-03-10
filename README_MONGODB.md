# MongoDB Integration - Complete Setup Guide

## 🎯 Project Status

This mobile app has been fully refactored to use **MongoDB exclusively** with a backend API.

### What Changed:
- ✅ Dark/Light mode removed (cleaner codebase)
- ✅ SQLite fallback removed (MongoDB only)
- ✅ Backend API added (Express.js)
- ✅ All connections configured and ready

### What's Needed:
- ⚠️ MongoDB Atlas IP whitelist configuration (CRITICAL)

---

## 🏗️ Architecture

```
MOBILE APP (React Native + Expo)
    ↓
    | HTTP Requests (axios)
    ↓
BACKEND API (Express.js on :3000)
    ↓
    | Mongoose connections
    ↓
MONGODB ATLAS (Cloud)
    ↓
    | Data retrieval
    ↓
MOBILE APP (displays data)
```

### Key Points:
- Mobile app **requires** backend to be running
- Backend **requires** MongoDB Atlas to be accessible
- MongoDB **requires** your IP address to be whitelisted

---

## ⚡ Quick Start (3 Steps)

### Step 1: Configure MongoDB Atlas IP Whitelist

**IMPORTANT**: This is the only thing preventing the system from working!

1. Go to: https://cloud.mongodb.com
2. Select "Cluster0"
3. Go to Security → Network Access
4. Click "ADD IP ADDRESS"
5. Enter: `0.0.0.0/0` (allows all IPs - for development)
6. Click "CONFIRM"
7. **Wait 1-2 minutes** for the whitelist to apply

### Step 2: Start Backend Server

```bash
cd backend
npm start
```

**Expected output:**
```
�� Connecting to MongoDB...
✅ Mongoose connected to MongoDB
🚀 Backend server running on http://localhost:3000
   GET /health - Health check
   GET /api/hackathons - All hackathons
   GET /api/teams - All teams
   GET /api/startups - All startups
   GET /api/it-hubs - All IT hubs
```

### Step 3: Test API and Run Mobile App

**Terminal 2 - Test API:**
```bash
# Health check
curl http://localhost:3000/health
# Expected: {"status":"OK","timestamp":"..."}

# Fetch hackathons
curl http://localhost:3000/api/hackathons
# Expected: {"success":true,"data":[]}
```

**Terminal 3 - Run Mobile App:**
```bash
npm start
# Press 'i' for iOS
# Press 'a' for Android
```

---

## 📚 API Endpoints

All endpoints return JSON with `success` and `data` fields:

| Endpoint | Method | Returns |
|----------|--------|---------|
| `/health` | GET | `{status: "OK", timestamp: "..."}` |
| `/api/hackathons` | GET | `{success: true, data: [hackathons]}` |
| `/api/hackathons/:id` | GET | `{success: true, data: hackathon}` |
| `/api/teams` | GET | `{success: true, data: [teams]}` |
| `/api/startups` | GET | `{success: true, data: [startups]}` |
| `/api/it-hubs` | GET | `{success: true, data: [hubs]}` |

---

## 🔐 Database Connection

**Connection String:**
```
mongodb+srv://12535_db_user:u3LuRzXk9yYziGuG@cluster0.zqjzh1y.mongodb.net/hackathon_db?retryWrites=true&w=majority
```

**Configured in:** `backend/.env`

**Database:** `hackathon_db`

**Collections:**
- `hackathons` - Hackathon events
- `teams` - Team information
- `startups` - Startup details
- `it-hubs` - IT Hub locations
- `users` - User profiles

---

## 🔧 Troubleshooting

### Backend won't connect to MongoDB
**Error:** `Could not connect to any servers in your MongoDB Atlas cluster`

**Solutions:**
1. Check MongoDB whitelist is set to `0.0.0.0/0`
2. Wait 1-2 minutes after updating whitelist
3. Verify MongoDB user permissions in Database Access
4. Try test command: `cd backend && node test-direct.js`

### Mobile app shows "Backend API not available"
**Solutions:**
1. Ensure backend is running: `cd backend && npm start`
2. Verify backend shows "✅ Mongoose connected"
3. Test API manually: `curl http://localhost:3000/health`
4. Check mobile `.env` has `EXPO_PUBLIC_API_URL=http://localhost:3000`

### No data shows in mobile app
**This is normal if:**
- Backend connected successfully
- No documents in MongoDB collections yet
- You need to add sample data manually

**To add sample data:**
Use MongoDB Atlas console or `mongosh` to insert documents

---

## 📁 Important Files

### Mobile App
- `src/services/mongodb.service.ts` - MongoDB service (no SQLite fallback)
- `.env` - Environment config with API URL
- `app/(tabs)/index.tsx` - Home screen that fetches hackathons

### Backend
- `backend/server.js` - Express server with API endpoints
- `backend/config/database.js` - MongoDB connection config
- `backend/.env` - MongoDB URI
- `backend/models/` - Mongoose schemas

### Documentation
- **`IMMEDIATE_NEXT_STEPS.md`** - 3-step fix (start here!)
- `QUICK_START_MONGODB.md` - Full setup guide
- `SETUP_INSTRUCTIONS.md` - Detailed troubleshooting
- `CHANGES_SUMMARY.md` - Technical details
- `README_MONGODB.md` - This file

---

## ✅ Testing Checklist

- [ ] MongoDB whitelist set to `0.0.0.0/0`
- [ ] Backend starts: `npm start` (in backend folder)
- [ ] Backend shows "✅ Mongoose connected"
- [ ] Health check works: `curl http://localhost:3000/health`
- [ ] API works: `curl http://localhost:3000/api/hackathons`
- [ ] Mobile app starts: `npm start` (in main folder)
- [ ] Mobile app does NOT show SQLite error
- [ ] Mobile app loads successfully
- [ ] Data displays in mobile app

---

## 🚀 Deployment

For production deployment:

1. **Use environment variables** instead of hardcoded IPs
2. **Add specific IP whitelist entry** instead of `0.0.0.0/0`
3. **Use backend on actual server** (not localhost)
4. **Update mobile app API URL** to point to server
5. **Enable CORS** with specific origins
6. **Use API authentication** (if needed)

---

## 📞 Support

If you encounter issues:

1. Check the troubleshooting section above
2. Read `SETUP_INSTRUCTIONS.md` for detailed debugging
3. Run `cd backend && node test-direct.js` to test MongoDB connection
4. Check backend console output for error messages
5. Check mobile app console (use `npm start` and check logs)

---

**Status:** ✅ Code Ready | ⚠️ MongoDB Setup Needed

**Next Action:** Follow **IMMEDIATE_NEXT_STEPS.md** to configure MongoDB whitelist!
