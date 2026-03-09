/**
 * MongoDB service - Fetch data from backend API
 */
import axios, { AxiosInstance } from "axios";

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || "http://localhost:3000";

interface MongoDBResponse<T> {
  success: boolean;
  data?: T[];
  error?: string;
}

class MongoDBService {
  private axiosInstance: AxiosInstance;

  constructor() {
    this.axiosInstance = axios.create({
      baseURL: API_BASE_URL,
      timeout: 30000,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }

  /**
   * Fetch hackathons from backend API connected to MongoDB
   */
  async getHackathons() {
    try {
      const response = await this.axiosInstance.get<MongoDBResponse<any>>(
        "/api/hackathons"
      );
      
      if (response.data.success && response.data.data) {
        return {
          success: true,
          data: response.data.data,
        };
      }
      
      return {
        success: false,
        error: "Failed to fetch hackathons",
        data: [],
      };
    } catch (error) {
      console.error("Error fetching hackathons from API:", error);
      return {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
        data: [],
      };
    }
  }

  /**
   * Fetch teams from backend API
   */
  async getTeams() {
    try {
      const response = await this.axiosInstance.get<MongoDBResponse<any>>(
        "/api/teams"
      );
      
      if (response.data.success && response.data.data) {
        return {
          success: true,
          data: response.data.data,
        };
      }
      
      return {
        success: false,
        error: "Failed to fetch teams",
        data: [],
      };
    } catch (error) {
      console.error("Error fetching teams:", error);
      return {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
        data: [],
      };
    }
  }

  /**
   * Fetch startups from backend API
   */
  async getStartups() {
    try {
      const response = await this.axiosInstance.get<MongoDBResponse<any>>(
        "/api/startups"
      );
      
      if (response.data.success && response.data.data) {
        return {
          success: true,
          data: response.data.data,
        };
      }
      
      return {
        success: false,
        error: "Failed to fetch startups",
        data: [],
      };
    } catch (error) {
      console.error("Error fetching startups:", error);
      return {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
        data: [],
      };
    }
  }

  /**
   * Fetch IT hubs from backend API
   */
  async getItHubs() {
    try {
      const response = await this.axiosInstance.get<MongoDBResponse<any>>(
        "/api/it-hubs"
      );
      
      if (response.data.success && response.data.data) {
        return {
          success: true,
          data: response.data.data,
        };
      }
      
      return {
        success: false,
        error: "Failed to fetch IT hubs",
        data: [],
      };
    } catch (error) {
      console.error("Error fetching IT hubs:", error);
      return {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
        data: [],
      };
    }
  }

  /**
   * Health check - verify API is running
   */
  async healthCheck() {
    try {
      const response = await this.axiosInstance.get("/health");
      return response.status === 200;
    } catch {
      return false;
    }
  }

  /**
   * Get API base URL
   */
  getApiUrl(): string {
    return API_BASE_URL;
  }
}

export const mongoService = new MongoDBService();

