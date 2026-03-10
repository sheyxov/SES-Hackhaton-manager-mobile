# Frontend Integration Guide: Using Mongoose Backend with Expo

This guide shows how to connect your Expo frontend to the MongoDB/Mongoose backend.

## Environment Setup

Update your `.env` file in the project root:

```env
# API Configuration
EXPO_PUBLIC_API_URL=http://localhost:3000
# For device testing, use your machine's IP:
# EXPO_PUBLIC_API_URL=http://192.168.1.100:3000

# Gemini API Key (existing)
EXPO_PUBLIC_GEMINI_API_KEY=YOUR_GEMINI_API_KEY_HERE
```

## Creating an API Service

Create `src/services/api.service.ts`:

```typescript
import axios, { AxiosError } from 'axios';
import { Platform } from 'react-native';

const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor for debugging
api.interceptors.request.use((config) => {
  console.log(`📤 [${config.method?.toUpperCase()}] ${config.url}`);
  return config;
});

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    console.log(`✅ Response received:`, response.status);
    return response;
  },
  (error: AxiosError) => {
    console.error(`❌ API Error:`, error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// Health Check
export const healthCheck = async () => {
  return api.get('/health');
};

// Hackathon Endpoints
export const getHackathons = async () => {
  const response = await api.get('/api/hackathons');
  return response.data.data;
};

export const getHackathonById = async (id: string) => {
  const response = await api.get(`/api/hackathons/${id}`);
  return response.data.data;
};

// Team Endpoints
export const getTeams = async () => {
  const response = await api.get('/api/teams');
  return response.data.data;
};

// Startup Endpoints
export const getStartups = async () => {
  const response = await api.get('/api/startups');
  return response.data.data;
};

// IT Hub Endpoints
export const getITHubs = async () => {
  const response = await api.get('/api/it-hubs');
  return response.data.data;
};

export default api;
```

## Using in React Components

### Example 1: Fetch Hackathons on Home Page

```typescript
// src/app/(tabs)/index.tsx
import React, { useEffect, useState } from 'react';
import { View, FlatList, ActivityIndicator } from 'react-native';
import { getHackathons } from '@/services/api.service';

export default function HomeScreen() {
  const [hackathons, setHackathons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchHackathons = async () => {
      try {
        setLoading(true);
        const data = await getHackathons();
        setHackathons(data);
      } catch (err: any) {
        setError(err.message);
        console.error('Failed to fetch hackathons:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchHackathons();
  }, []);

  if (loading) {
    return <ActivityIndicator size="large" />;
  }

  if (error) {
    return (
      <View>
        <Text>Error: {error}</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={hackathons}
      keyExtractor={(item) => item._id}
      renderItem={({ item }) => (
        <View>
          <Text>{item.name}</Text>
          <Text>{item.location}</Text>
        </View>
      )}
    />
  );
}
```

### Example 2: Fetch Teams with Population

```typescript
// src/app/(tabs)/teams.tsx
import React, { useEffect, useState } from 'react';
import { View, FlatList, Text } from 'react-native';
import { getTeams } from '@/services/api.service';

export default function TeamsScreen() {
  const [teams, setTeams] = useState([]);

  useEffect(() => {
    const fetchTeams = async () => {
      try {
        const data = await getTeams();
        // Data includes populated members and hackathon_id
        setTeams(data);
      } catch (error) {
        console.error('Failed to fetch teams:', error);
      }
    };

    fetchTeams();
  }, []);

  return (
    <FlatList
      data={teams}
      keyExtractor={(item) => item._id}
      renderItem={({ item }) => (
        <View>
          <Text>{item.name}</Text>
          <Text>Members: {item.members?.length || 0}</Text>
          <Text>Status: {item.status}</Text>
        </View>
      )}
    />
  );
}
```

### Example 3: Use with React Query (Recommended)

```typescript
// src/hooks/useHackathons.ts
import { useQuery } from '@tanstack/react-query';
import { getHackathons } from '@/services/api.service';

export function useHackathons() {
  return useQuery({
    queryKey: ['hackathons'],
    queryFn: getHackathons,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

export function useHackathon(id: string) {
  return useQuery({
    queryKey: ['hackathon', id],
    queryFn: () => getHackathonById(id),
    enabled: !!id,
  });
}
```

## Hybrid Approach: MongoDB + SQLite

For offline support and better UX:

```typescript
// src/services/dataSync.service.ts
import * as SQLite from 'expo-sqlite';
import { getHackathons } from './api.service';

const db = SQLite.openDatabaseSync('app.db');

export async function syncHackathonsFromMongoDB() {
  try {
    // Fetch from MongoDB
    const mongoHackathons = await getHackathons();

    // Clear and update SQLite
    await db.execAsync('DELETE FROM hackathons');
    
    for (const hackathon of mongoHackathons) {
      await db.runAsync(
        'INSERT INTO hackathons (id, name, location, description, start_date, end_date) VALUES (?, ?, ?, ?, ?, ?)',
        [
          hackathon._id,
          hackathon.name,
          hackathon.location,
          hackathon.description,
          hackathon.start_date,
          hackathon.end_date,
        ]
      );
    }

    console.log('✅ Synced hackathons from MongoDB');
  } catch (error) {
    console.error('❌ Sync failed, using cached data');
    // Fallback to SQLite if API fails
  }
}

export async function getHackathonsFromCache() {
  const result = await db.getAllAsync('SELECT * FROM hackathons');
  return result;
}
```

## Testing the Integration

### 1. Start Backend
```bash
cd backend
npm start
```

Expected output:
```
✅ Mongoose connected to MongoDB
🚀 Backend server running on http://localhost:3000
```

### 2. Test API Endpoints
```bash
# Health check
curl http://localhost:3000/health

# Get hackathons
curl http://localhost:3000/api/hackathons | jq

# Get teams with populated data
curl http://localhost:3000/api/teams | jq
```

### 3. Update `.env` for Testing
```env
# For simulator/emulator on same machine
EXPO_PUBLIC_API_URL=http://localhost:3000

# For physical device on LAN
EXPO_PUBLIC_API_URL=http://192.168.1.100:3000

# Check your machine IP with
# macOS/Linux: ifconfig | grep "inet"
# Windows: ipconfig
```

### 4. Test from Expo App
```typescript
// In a test component
import { useEffect } from 'react';
import { healthCheck } from '@/services/api.service';

useEffect(() => {
  healthCheck()
    .then(() => console.log('✅ Connected to backend!'))
    .catch(err => console.error('❌ Cannot reach backend:', err));
}, []);
```

## Production Considerations

### API URL Management
```typescript
// environment.ts
const ENV = {
  DEV: {
    apiUrl: 'http://localhost:3000',
  },
  STAGING: {
    apiUrl: 'https://staging-api.example.com',
  },
  PROD: {
    apiUrl: 'https://api.example.com',
  },
};

export default ENV[process.env.NODE_ENV || 'DEV'];
```

### Error Handling
```typescript
// Create error boundary
export class APIError extends Error {
  constructor(
    public status: number,
    public message: string,
    public data?: any
  ) {
    super(message);
  }
}

// Use in components
try {
  const data = await getHackathons();
} catch (error) {
  if (error instanceof APIError) {
    if (error.status === 401) {
      // Handle auth error
    }
  }
}
```

## Troubleshooting

### "Cannot reach backend" on device
1. Ensure backend is running: `npm start` in `backend/` folder
2. Check machine IP: `ifconfig | grep inet`
3. Update `.env` with correct IP
4. Verify device is on same network

### "CORS error"
- Backend already has CORS enabled
- Check if backend is actually running

### "Timeout errors"
- Increase timeout in axios config
- Check network connection
- Verify firewall isn't blocking port 3000

### "Validation errors"
- Check field types match schema
- Verify all required fields are present
- Review error message in API response

## Reference

- **API Service**: `src/services/api.service.ts`
- **Custom Hooks**: `src/hooks/useHackathons.ts` (example)
- **Models**: `backend/models/*.js`
- **API Docs**: See backend server console output
