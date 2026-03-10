# Project Structure

## 📁 Root Directory

### 📖 Documentation (Read in order)
- **README.md** - Main project overview
- **IMMEDIATE_NEXT_STEPS.md** - Setup instructions (START HERE)
- **README_MONGODB.md** - MongoDB integration guide
- **QUICK_START_MONGODB.md** - Quick setup reference
- **STATUS.md** - Project status and completion
- **ACCOUNTS.md** - Demo user accounts

### 📦 Configuration Files
- `package.json` - NPM dependencies
- `app.json` - Expo app configuration
- `.env` - Environment variables (local development)
- `.env.example` - Example environment file
- `tsconfig.json` - TypeScript configuration
- `tailwind.config.js` - Tailwind CSS configuration
- `babel.config.js` - Babel configuration
- `metro.config.js` - Metro bundler configuration

---

## 📂 Source Code (`src/`)

### 🔐 Authentication
```
src/services/
├── auth.service.ts          - Authentication logic
```

### 🗄️ Data Management
```
src/services/
├── mongodb.service.ts       - MongoDB connection (no SQLite fallback)
└── data.service.ts          - SQLite service (legacy, not used)
```

### 🎨 UI Components
```
src/components/
├── ui/                      - Reusable UI elements
│   ├── Button.tsx
│   ├── Input.tsx
│   └── Card.tsx
├── auth/                    - Authentication components
├── home/                    - Home screen components
└── profile/                 - Profile components
```

### 📱 App Layout
```
src/types/
├── models.ts                - TypeScript interfaces
└── database.types.ts        - Database type definitions

app/
├── _layout.tsx              - Main layout (no ThemeProvider)
├── (tabs)/                  - Tab-based navigation
│   ├── _layout.tsx
│   ├── index.tsx            - Home screen
│   └── profile.tsx
└── (auth)/                  - Auth screens
    ├── login.tsx
    └── register.tsx
```

---

## 🔧 Backend (`backend/`)

### 🚀 Server
```
backend/
├── server.js                - Express.js API server
├── .env                     - MongoDB URI and config
└── package.json             - Backend dependencies
```

### 🗃️ Database
```
backend/config/
└── database.js              - MongoDB connection config

backend/models/
├── Hackathon.js             - Hackathon schema
├── Team.js                  - Team schema
├── Startup.js               - Startup schema
├── ITHub.js                 - IT Hub schema
└── User.js                  - User schema
```

### 🧪 Testing
```
backend/
└── test-direct.js           - Direct MongoDB connection test
```

---

## 📚 API Endpoints

```
GET  /health                 - Health check
GET  /api/hackathons         - Get all hackathons
GET  /api/hackathons/:id     - Get single hackathon
GET  /api/teams              - Get all teams
GET  /api/startups           - Get all startups
GET  /api/it-hubs            - Get all IT hubs
```

---

## 🗑️ Deleted Files

The following files have been removed (redundant documentation):
- ❌ API_FIX.md
- ❌ CHANGES_SUMMARY.md
- ❌ CLEANUP_NOTES.md
- ❌ DARK_MODE_GUIDE.md
- ❌ FRONTEND_INTEGRATION.md
- ❌ INDEX.md
- ❌ INTEGRATION_SUMMARY.md
- ❌ MONGODB_SETUP.md
- ❌ MONGODB_SETUP_STATUS.md
- ❌ MONGOOSE_SETUP.md
- ❌ SETUP_COMPLETE.md
- ❌ SETUP_INSTRUCTIONS.md
- ❌ docs/FOLDER_STRUCTURE.md
- ❌ backend/test-api.sh
- ❌ backend/test-connection.js
- ❌ backend/test-mongo.js

---

## 🚀 Getting Started

1. **Setup:** Read `IMMEDIATE_NEXT_STEPS.md`
2. **Configure MongoDB:** Add IP to Atlas whitelist (0.0.0.0/0)
3. **Start Backend:** `cd backend && npm start`
4. **Run Mobile App:** `npm start` (root folder)
5. **Test:** Press 'i' for iOS simulator

---

## 📦 Dependencies

- **Frontend:** React Native, Expo, Tailwind CSS, Axios
- **Backend:** Express.js, Mongoose, CORS
- **Database:** MongoDB Atlas (cloud)
- **Language:** TypeScript

---

## 🔑 Demo Accounts

See `ACCOUNTS.md` for test user credentials (@gmail.com)

