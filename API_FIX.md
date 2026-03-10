# MongoDB Connection Fix - Troubleshooting Guide

## 🔧 What Was Fixed

### Problem
- Frontend was timing out when fetching data from MongoDB API
- Error: `timeout of 30000ms exceeded`
- API URL was pointing to Docker IP `172.17.0.1:3000` (doesn't work in Expo)

### Solution Applied

**1. Updated Frontend `.env`**
```env
# BEFORE (incorrect - Docker IP)
EXPO_PUBLIC_API_URL=http://172.17.0.1:3000

# AFTER (correct - localhost)
EXPO_PUBLIC_API_URL=http://localhost:3000
```

**2. Improved MongoDB Service**
- Reduced timeout from 30s to 10s for faster fallback
- Added health check before making requests
- Automatic fallback to SQLite if API is unavailable
- Better error handling and logging

**3. Backend Server**
- ✅ Started and verified running
- ✅ Connected to MongoDB Atlas
- ✅ All API endpoints working

---

## ✅ Current Status

### Backend
```
✅ Status: Running on http://localhost:3000
✅ MongoDB: Connected to Atlas
✅ Health Check: Passing
✅ API Endpoints: All responding
```

### Frontend
```
✅ API URL: http://localhost:3000
✅ Fallback: SQLite (if API unavailable)
✅ Timeout: 10 seconds (configurable)
✅ Ready: To fetch MongoDB data
```

---

## 🚀 How to Use

### For Web/Emulator (Same Machine)
```env
EXPO_PUBLIC_API_URL=http://localhost:3000
```

### For Physical Device (LAN)
Find your machine IP:
```bash
# macOS/Linux
ifconfig | grep "inet " | grep -v 127.0.0.1

# Windows
ipconfig
```

Then update `.env`:
```env
EXPO_PUBLIC_API_URL=http://192.168.1.100:3000
# Replace 192.168.1.100 with your actual IP
```

### For Production
```env
EXPO_PUBLIC_API_URL=https://api.yourdomain.com
```

---

## 🔄 Data Flow

```
Expo App (Frontend)
    ↓
MongoDB Service (improved with fallback)
    ↓
┌─────────────────────┐
│ Health Check        │
└─────────────────────┘
    ↓                    ↓
Success            Timeout/Error
    ↓                    ↓
MongoDB API         SQLite Database
    ↓                    ↓
Display Data        Display Cached Data
```

---

## 🧪 Testing

### 1. Verify Backend is Running
```bash
# Check if process is running
ps aux | grep "node server.js"

# Or start it manually
cd backend && npm start
```

### 2. Test API Endpoints
```bash
# Health check
curl http://localhost:3000/health | jq

# Get hackathons
curl http://localhost:3000/api/hackathons | jq

# Get teams
curl http://localhost:3000/api/teams | jq

# Get startups
curl http://localhost:3000/api/startups | jq

# Get IT hubs
curl http://localhost:3000/api/it-hubs | jq
```

### 3. Test from Expo App
The app will automatically:
1. Try to fetch from MongoDB API (10s timeout)
2. If API unavailable, fetch from SQLite
3. Display data from whichever source is available

---

## 🛠️ Configuration Reference

### MongoDB Service Timeout
**File**: `src/services/mongodb.service.ts`
**Current Timeout**: 10 seconds (optimal balance)

To change:
```typescript
timeout: 10000, // Change to desired milliseconds
```

### Health Check Timeout
**Current**: 3 seconds (quick check)

```typescript
timeout: 3000, // Change to desired milliseconds
```

---

## 📊 Data Sources Priority

1. **Primary**: MongoDB API (`localhost:3000`)
   - Real-time data
   - Cloud-hosted
   - Shared across users

2. **Fallback**: SQLite Database
   - Cached locally
   - Available offline
   - Last synced data

---

## 🔐 Security Notes

### Development
- `localhost:3000` is safe for local development
- No authentication needed for local testing

### Production
- Use HTTPS: `https://api.yourdomain.com`
- Implement API authentication (JWT, API keys)
- Add rate limiting
- Use environment-specific URLs

---

## 🆘 Common Issues & Fixes

### Issue: "Connection refused" or "Cannot reach backend"

**Solution 1**: Start backend server
```bash
cd backend && npm start
```

**Solution 2**: Check backend is actually running
```bash
lsof -i :3000  # Shows process using port 3000
```

**Solution 3**: Change port if 3000 is in use
```bash
PORT=3001 npm start
```

### Issue: Expo app on physical device can't reach backend

**Solution**: Use machine IP instead of localhost
```bash
# Get your machine IP
ifconfig | grep "inet " | grep -v 127.0.0.1

# Update .env
EXPO_PUBLIC_API_URL=http://192.168.1.100:3000
```

### Issue: Still getting timeout errors

**Solution 1**: Check if MongoDB is accessible
```bash
cd backend && node test-connection.js
```

**Solution 2**: Increase timeout temporarily (in mongodb.service.ts)
```typescript
timeout: 15000, // Increase to 15 seconds
```

**Solution 3**: Check network connection
```bash
ping google.com  # Test internet
curl http://localhost:3000/health  # Test backend
```

### Issue: Data not updating

**Solution 1**: Force refresh in app (pull to refresh)

**Solution 2**: Restart backend
```bash
# Stop current backend (find PID first)
ps aux | grep "node server.js"
kill -9 <PID>

# Start fresh
cd backend && npm start
```

**Solution 3**: Check MongoDB Atlas connectivity
```bash
cd backend && node test-connection.js
```

---

## 📈 Performance Tips

### Reduce Timeout for Better UX
```typescript
// Faster fallback to SQLite if API is slow
timeout: 5000,  // 5 seconds instead of 10
```

### Add Response Caching
```typescript
// Cache API responses for 5 minutes
const CACHE_DURATION = 5 * 60 * 1000;
```

### Batch Requests
```typescript
// Fetch all data in one request
Promise.all([
  mongoService.getHackathons(),
  mongoService.getTeams(),
  mongoService.getStartups(),
  mongoService.getItHubs(),
])
```

---

## 📚 Files Modified

### `.env`
- Changed `EXPO_PUBLIC_API_URL` from `http://172.17.0.1:3000` to `http://localhost:3000`
- Added `EXPO_PUBLIC_GEMINI_API_KEY` placeholder

### `src/services/mongodb.service.ts`
- Reduced timeout from 30s to 10s
- Added health check before API calls
- Added automatic fallback to SQLite
- Improved error handling and logging

---

## ✅ Verification Checklist

- [ ] Backend is running: `npm start` in `backend/` folder
- [ ] `.env` has correct API URL: `http://localhost:3000`
- [ ] Health check passes: `curl http://localhost:3000/health`
- [ ] API returns data: `curl http://localhost:3000/api/hackathons`
- [ ] App loads without timeout error
- [ ] Data displays from either MongoDB or SQLite

---

## 🎯 Next Steps

1. **Test the app**
   - Clear cache: `npx expo start -c`
   - Restart app to load new `.env` values

2. **Monitor API calls**
   - Check console logs for API status
   - Verify fallback to SQLite works

3. **For physical devices**
   - Update `.env` with your machine IP
   - Ensure device is on same network

4. **For production**
   - Deploy backend to cloud (AWS, Heroku, etc.)
   - Update `.env` with production URL
   - Add authentication layer
   - Enable HTTPS

---

## 📞 Support

- Backend won't start: Check port 3000 is free
- API timeout: Increase timeout in mongodb.service.ts
- Data not syncing: Restart backend server
- Network issues: Check internet connection

**Status**: ✅ **FIXED - Ready to Use**
