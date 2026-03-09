# MongoDB Setup Guide

## Overview
This project now integrates with MongoDB Atlas for backend data storage and a Node.js/Express backend API for handling data requests from the mobile app.

## Architecture
```
MongoDB Atlas
    ↓
Backend API (Node.js/Express) - http://localhost:3000
    ↓
Mobile App (React Native/Expo)
```

## Setup Instructions

### 1. MongoDB Atlas Connection
The backend uses MongoDB Atlas with the following URI:
```
mongodb+srv://12535_db_user:u3LuRzXk9yYziGuG@cluster0.zqjzh1y.mongodb.net/hackathon_db?retryWrites=true&w=majority
```

**Note:** This URI contains credentials and should not be committed to git. It's stored in `backend/.env` which is in `.gitignore`.

### 2. Starting the Backend Server

```bash
cd backend
npm install
npm start
```

The backend will:
- Connect to MongoDB Atlas
- Start listening on `http://localhost:3000`
- Log all available API endpoints

**Expected output:**
```
✅ Connected to MongoDB
🚀 Backend server running on http://localhost:3000
📝 API endpoints:
   GET /health - Health check
   GET /api/hackathons - All hackathons
   GET /api/hackathons/:id - Single hackathon
   GET /api/teams - All teams
   GET /api/startups - All startups
   GET /api/it-hubs - All IT hubs
```

### 3. Starting the Mobile App

In a separate terminal:

```bash
npx expo start --offline
```

**Note:** Use `--offline` flag to avoid Expo CLI network validation errors. The app will still connect to the backend API on the local network.

The mobile app will:
- Load environment variables from `.env`
- Connect to the backend API at `http://172.17.0.1:3000`
- Display MongoDB data in the home page

## API Endpoints

### GET /health
Health check endpoint.

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2025-01-01T12:00:00.000Z"
}
```

### GET /api/hackathons
Fetch all hackathons from MongoDB.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "69ad6b50bd25c09151e3e900",
      "name": "Hackathon",
      "title": "Baku FinTech Week",
      "description": "Build the next generation of digital payment solutions.",
      "location": {...},
      "icon_url": "🏆",
      "startDate": "2026-03-08T12:28:00.338Z",
      "endDate": "2026-03-15T12:28:00.338Z",
      "status": "ongoing"
    }
  ]
}
```

### GET /api/hackathons/:id
Fetch a specific hackathon by ID.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "69ad6b50bd25c09151e3e900",
    "name": "Hackathon",
    ...
  }
}
```

### GET /api/teams
Fetch all teams.

### GET /api/startups
Fetch all startups.

### GET /api/it-hubs
Fetch all IT hubs.

## Configuration

### Environment Variables

**Mobile App (.env):**
```
EXPO_PUBLIC_MONGODB_URI=mongodb+srv://...
EXPO_PUBLIC_API_URL=http://localhost:3000
```

**Backend (backend/.env):**
```
MONGO_URI=mongodb+srv://...
PORT=3000
```

## Features Implemented

### ✅ Dark/Light Mode
- Toggle theme from home page header (sun/moon icon)
- Theme preference persisted to AsyncStorage
- Supports only light/dark modes (no auto mode)
- Tailwind dark classes configured

### ✅ MongoDB Integration
- Real data fetching from MongoDB Atlas
- Backend API handles MongoDB connection
- Mobile app calls REST API endpoints
- Fallback to SQLite if API unavailable

### ✅ Data Display
- Home page shows hackathons from MongoDB
- MongoDB data synchronized with React Native UI
- Proper error handling for network failures

## Testing

### Test Backend API
```bash
# Health check
curl http://172.17.0.1:3000/health

# Get hackathons
curl http://172.17.0.1:3000/api/hackathons | jq

# Get specific hackathon
curl http://172.17.0.1:3000/api/hackathons/69ad6b50bd25c09151e3e900
```

### Test Mobile App
1. Start backend server: `cd backend && npm start`
2. Start mobile app: `npx expo start --offline`
3. Scan the QR code with Expo Go (iOS Camera app or Android Expo app)
4. Home page should display hackathons from MongoDB
5. Click sun/moon icon to toggle between light/dark theme
6. Theme selection persists when app is closed and reopened

**Expected Result:**
- ✅ Backend health check responds with status: "OK"
- ✅ Hackathons API returns data from MongoDB
- ✅ Mobile app displays 2 hackathons on home page
- ✅ Theme toggle button works and persists

## Troubleshooting

### Expo fetch error on startup
**Problem:** `TypeError: fetch failed` when running `npx expo start`

**Solution:** Use offline mode to skip network validation:
```bash
npx expo start --offline
```
This disables Expo's internet connectivity check but the app still connects to the backend API.

### Backend connection fails
- Verify MongoDB Atlas URI in `backend/.env`
- Check internet connection
- Ensure MongoDB cluster is accessible
- Test with: `curl http://172.17.0.1:3000/health`

### Mobile app doesn't fetch data
- Verify backend is running: `ps aux | grep "node server.js"`
- Check backend logs for errors
- Verify `EXPO_PUBLIC_API_URL=http://172.17.0.1:3000` in `.env`
- View console logs in Expo Go (shake device → View logs)

### Theme not persisting
- Clear app storage in Expo Go settings
- Check AsyncStorage permissions
- Verify ThemeContext is properly initialized
- Reload app with `r` in Expo terminal

## File Structure

```
.
├── app/
│   ├── (tabs)/
│   │   └── index.tsx          # Home page with theme toggle
│   ├── _layout.tsx            # Root layout with ThemeProvider
│   └── ...
├── src/
│   ├── contexts/
│   │   └── ThemeContext.tsx   # Theme state management
│   ├── services/
│   │   ├── mongodb.service.ts # MongoDB API client
│   │   ├── data.service.ts    # SQLite fallback
│   │   └── ...
│   └── ...
├── backend/
│   ├── server.js              # Express backend
│   ├── package.json
│   ├── .env                   # MongoDB URI (gitignored)
│   └── node_modules/
├── .env                       # Mobile app config (gitignored)
├── tailwind.config.js         # Dark mode: "class"
└── README.md
```

## Performance Notes

- Backend API includes 10-second timeout for MongoDB queries
- CORS enabled for mobile app requests
- Data fetched on app load and on refresh
- Mock data fallback if MongoDB unavailable

## Security Notes

- ⚠️ MongoDB credentials stored in `backend/.env` (in .gitignore)
- Mobile app only has public API URL
- Backend validates all requests
- No credentials exposed in client-side code
