# MongoDB Integration - Complete Guide Index

## 🎯 Quick Start (5 minutes)

1. **Start Backend**
   ```bash
   cd backend && npm start
   ```
   Expected: `✅ Mongoose connected to MongoDB`

2. **Restart Expo**
   ```bash
   npx expo start -c
   ```
   The `-c` flag clears the cache and loads new `.env` values

3. **Done!**
   Your app will now fetch data from MongoDB without timeout errors.

---

## 📚 Documentation Map

### For Getting Started
- **[README.md](./README.md)** - Project overview and quick setup
- **[SETUP_COMPLETE.md](./SETUP_COMPLETE.md)** - Verification checklist

### For API/Connection Issues
- **[API_FIX.md](./API_FIX.md)** ⭐ **START HERE FOR FIXES**
  - What was wrong
  - How it was fixed
  - Troubleshooting guide
  - Configuration reference

### For MongoDB Setup
- **[MONGOOSE_SETUP.md](./MONGOOSE_SETUP.md)** - Detailed Mongoose configuration
  - Model schemas
  - Data creation examples
  - Query examples
  - Next steps

### For Technical Details
- **[INTEGRATION_SUMMARY.md](./INTEGRATION_SUMMARY.md)** - Technical architecture
  - Model overview
  - File structure
  - Features explained
  - Common usage patterns

### For Frontend Integration
- **[FRONTEND_INTEGRATION.md](./FRONTEND_INTEGRATION.md)** - Connecting Expo to backend
  - API service examples
  - React hooks
  - Hybrid SQLite+MongoDB approach
  - Testing guide

---

## ✅ What Was Fixed

### Issue
- Expo app timing out when fetching from MongoDB API
- Error: `[AxiosError: timeout of 30000ms exceeded]`

### Root Cause
- Frontend `.env` had wrong API URL: `http://172.17.0.1:3000` (Docker IP)
- 30-second timeout was too long with no fallback

### Solution
✅ Fixed `.env` with correct API URL: `http://localhost:3000`
✅ Reduced timeout from 30s to 10s with smart fallback
✅ Added automatic SQLite fallback if API unavailable

---

## 🔧 Files Modified

```
✅ .env
   └─ EXPO_PUBLIC_API_URL: http://172.17.0.1:3000 → http://localhost:3000

✅ src/services/mongodb.service.ts
   ├─ Timeout: 30s → 10s
   ├─ Added health check
   ├─ Added SQLite fallback
   └─ Improved error handling
```

---

## 📊 Architecture

```
Expo App
    ↓
MongoDB Service (with smart fallback)
    ↓
Health Check (3s timeout)
    ↓
    ├─ Success → MongoDB API (10s timeout)
    └─ Failure → SQLite Database (immediate)
    ↓
Display Data
```

---

## 🧪 Quick Test

```bash
# Test backend health
curl http://localhost:3000/health | jq

# Get hackathons
curl http://localhost:3000/api/hackathons | jq

# Get teams
curl http://localhost:3000/api/teams | jq
```

---

## 🌐 For Different Environments

### Local Development (Same Machine)
```env
EXPO_PUBLIC_API_URL=http://localhost:3000
```

### Physical Device on LAN
```bash
# Find your machine IP
ifconfig | grep "inet " | grep -v 127.0.0.1
# e.g., 192.168.1.100

# Update .env
EXPO_PUBLIC_API_URL=http://192.168.1.100:3000
```

### Production
```env
EXPO_PUBLIC_API_URL=https://api.yourdomain.com
# Plus: Add authentication, HTTPS, rate limiting
```

---

## ✨ Key Features

✅ **Smart Timeout**
- 3s health check to determine data source
- 10s API timeout (if healthy)
- Fallback to SQLite (instant)

✅ **Hybrid Data**
- MongoDB: Real-time, cloud-synced
- SQLite: Cached, offline-available

✅ **Error Recovery**
- API timeout? Use cache
- API error? Use cache
- Network down? Use cache

✅ **Automatic Fallback**
- No manual intervention needed
- Graceful degradation

---

## 📁 Project Structure

```
SES-Hackathon-manager-mobile/
├── backend/
│   ├── config/
│   │   └── database.js                 ← Mongoose config
│   ├── models/
│   │   ├── Hackathon.js               ← Hackathon schema
│   │   ├── Team.js
│   │   ├── User.js
│   │   ├── Startup.js
│   │   └── ITHub.js
│   ├── server.js                      ← Express + API
│   ├── test-connection.js
│   └── .env
├── src/
│   ├── services/
│   │   ├── mongodb.service.ts         ← ⭐ UPDATED
│   │   └── data.service.ts            ← SQLite fallback
│   └── ...
├── .env                               ← ⭐ UPDATED
├── API_FIX.md                         ← 📖 Read this first!
├── MONGOOSE_SETUP.md
├── INTEGRATION_SUMMARY.md
├── FRONTEND_INTEGRATION.md
└── README.md
```

---

## 🚀 Quick Start Commands

```bash
# Start backend
cd backend && npm start

# Test connection
cd backend && node test-connection.js

# Clear Expo cache and restart
npx expo start -c

# Test API
curl http://localhost:3000/health | jq
curl http://localhost:3000/api/hackathons | jq
```

---

## 🔒 Security Checklist

- ✅ `.env` is in `.gitignore`
- ✅ Local development uses `localhost:3000`
- ⚠️ TODO: Add JWT authentication
- ⚠️ TODO: Use HTTPS for production
- ⚠️ TODO: Add rate limiting
- ⚠️ TODO: Validate all requests

---

## 📖 Where to Find What

| What I Need | Read This | Time |
|------------|-----------|------|
| Quick fix for timeout | [API_FIX.md](./API_FIX.md) | 5 min |
| Setup MongoDB | [MONGOOSE_SETUP.md](./MONGOOSE_SETUP.md) | 15 min |
| Frontend examples | [FRONTEND_INTEGRATION.md](./FRONTEND_INTEGRATION.md) | 10 min |
| Technical details | [INTEGRATION_SUMMARY.md](./INTEGRATION_SUMMARY.md) | 20 min |
| Verification | [SETUP_COMPLETE.md](./SETUP_COMPLETE.md) | 5 min |

---

## ✅ Verification Checklist

- [ ] Backend is running: `npm start` in `backend/`
- [ ] `.env` has correct API URL: `http://localhost:3000`
- [ ] Health check passes: `curl http://localhost:3000/health`
- [ ] API returns data: `curl http://localhost:3000/api/hackathons`
- [ ] App starts without timeout
- [ ] Data displays (from MongoDB or SQLite)
- [ ] Fallback works when API unavailable

---

## 💬 Common Questions

**Q: Why am I still getting timeout errors?**
A: Make sure:
1. Backend is running: `npm start`
2. `.env` has correct URL (not Docker IP)
3. Clear Expo cache: `npx expo start -c`

**Q: How do I use on a physical device?**
A: Use your machine IP instead of `localhost`:
1. Find IP: `ifconfig | grep inet`
2. Update `.env`: `EXPO_PUBLIC_API_URL=http://192.168.x.x:3000`
3. Restart Expo

**Q: What if API fails?**
A: App automatically uses SQLite cache - no user action needed!

**Q: How long does it take to load?**
A: 
- API available: Instant (after 3s health check)
- API down: Instant (uses SQLite cache)
- Max: 10-13 seconds (if API times out)

---

## 🎯 Next Steps

1. ✅ Fix is complete - restart your app
2. 📖 Read [API_FIX.md](./API_FIX.md) for details
3. 🧪 Test the different scenarios
4. 🚀 Deploy backend to production
5. 🔐 Add authentication before going live

---

## 📞 Support

- Backend won't start? Check port 3000 is free
- API timeout? Verify backend is running
- Data not showing? Check SQLite fallback works
- Still stuck? See [API_FIX.md](./API_FIX.md) troubleshooting

---

**Status**: ✅ **FIXED AND READY**

Your MongoDB API connection is optimized and ready to use!
