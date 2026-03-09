/**
 * MongoDB service - Fetch data from MongoDB Atlas
 */
import axios, { AxiosInstance } from "axios";

const MONGO_URI = process.env.EXPO_PUBLIC_MONGODB_URI;

interface MongoDBResponse<T> {
  result: T[];
  status?: number;
}

class MongoDBService {
  private axiosInstance: AxiosInstance;

  constructor() {
    this.axiosInstance = axios.create({
      timeout: 10000,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }

  /**
   * Generic query to MongoDB using connection string
   * This uses a simple REST approach - in production, use MongoDB Realm or Data API
   */
  async getHackathons() {
    try {
      // For now, we'll use a mock function since direct MongoDB access from React Native
      // requires a backend API. In production, you would have:
      // 1. REST API backend (Node.js/Express)
      // 2. MongoDB Realm SDK
      // 3. MongoDB Data API
      
      // Mock data for now - replace with actual API call
      return {
        success: true,
        data: [
          {
            id: "hack-1",
            name: "FinTech Hackathon 2025",
            description: "Financial technology innovation challenge",
            location: "Bakı, Azərbaycan",
            start_date: "2025-04-01",
            end_date: "2025-04-03",
            latitude: 40.3777,
            longitude: 49.892,
            icon_url: "🏆",
          },
          {
            id: "hack-2",
            name: "HealthTech Summit",
            description: "Healthcare technology summit",
            location: "Sumqayıt, Azərbaycan",
            start_date: "2025-05-01",
            end_date: "2025-05-03",
            latitude: 40.5897,
            longitude: 49.6686,
            icon_url: "💻",
          },
          {
            id: "hack-3",
            name: "AI Innovation Challenge",
            description: "Artificial Intelligence innovation challenge",
            location: "Gəncə, Azərbaycan",
            start_date: "2025-06-01",
            end_date: "2025-06-03",
            latitude: 40.6769,
            longitude: 46.3567,
            icon_url: "🤖",
          },
        ],
      };
    } catch (error) {
      console.error("Error fetching hackathons:", error);
      return {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
        data: [],
      };
    }
  }

  /**
   * Note: To use real MongoDB Atlas in React Native:
   * 
   * Option 1: Create REST API Backend
   * - Build Node.js/Express server
   * - Connect it to MongoDB Atlas
   * - Mobile app calls REST API
   * 
   * Option 2: Use MongoDB Realm SDK
   * - npm install realm
   * - Sync data with MongoDB
   * 
   * Option 3: Use MongoDB Data API
   * - Enable Data API in MongoDB Atlas
   * - Call endpoints directly from app
   * 
   * MONGO_URI: mongodb+srv://12535_db_user:u3LuRzXk9yYziGuG@cluster0.zqjzh1y.mongodb.net/hackathon_db
   */
  getMongoUri(): string {
    return MONGO_URI || "";
  }
}

export const mongoService = new MongoDBService();
