/**
 * MongoDB service - Fetch data from backend API
 * Features: Timeout handling, error reporting (no fallback)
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
  private isApiAvailable: boolean = false;

  constructor() {
    this.axiosInstance = axios.create({
      baseURL: API_BASE_URL,
      timeout: 10000,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }

  /**
   * Health check - verify API is running
   */
  async healthCheck(): Promise<boolean> {
    try {
      const response = await this.axiosInstance.get("/health", {
        timeout: 5000,
      });
      this.isApiAvailable = response.status === 200;
      return this.isApiAvailable;
    } catch (error) {
      this.isApiAvailable = false;
      return false;
    }
  }

  /**
   * Fetch hackathons from backend API connected to MongoDB
   */
  async getHackathons() {
    try {
      // Check if API is available
      if (!this.isApiAvailable) {
        const isHealthy = await this.healthCheck();
        if (!isHealthy) {
          throw new Error(
            "Backend API not available. Make sure backend server is running on " +
            API_BASE_URL
          );
        }
      }

      const response = await this.axiosInstance.get<MongoDBResponse<any>>(
        "/api/hackathons"
      );

      if (response.data.success && response.data.data) {
        return {
          success: true,
          data: response.data.data,
        };
      }

      throw new Error(response.data.error || "Failed to fetch hackathons");
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : "Unknown error";
      console.error("Failed to fetch hackathons from MongoDB:", errorMsg);
      return {
        success: false,
        error: errorMsg,
        data: [],
      };
    }
  }

  /**
   * Fetch teams from backend API
   */
  async getTeams() {
    try {
      const isHealthy = await this.healthCheck();
      if (!isHealthy) {
        throw new Error(
          "Backend API not available. Make sure backend server is running on " +
          API_BASE_URL
        );
      }

      const response = await this.axiosInstance.get<MongoDBResponse<any>>(
        "/api/teams"
      );

      if (response.data.success && response.data.data) {
        return {
          success: true,
          data: response.data.data,
        };
      }

      throw new Error(response.data.error || "Failed to fetch teams");
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : "Unknown error";
      console.error("Failed to fetch teams from MongoDB:", errorMsg);
      return {
        success: false,
        error: errorMsg,
        data: [],
      };
    }
  }

  /**
   * Fetch startups from backend API
   */
  async getStartups() {
    try {
      const isHealthy = await this.healthCheck();
      if (!isHealthy) {
        throw new Error(
          "Backend API not available. Make sure backend server is running on " +
          API_BASE_URL
        );
      }

      const response = await this.axiosInstance.get<MongoDBResponse<any>>(
        "/api/startups"
      );

      if (response.data.success && response.data.data) {
        return {
          success: true,
          data: response.data.data,
        };
      }

      throw new Error(response.data.error || "Failed to fetch startups");
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : "Unknown error";
      console.error("Failed to fetch startups from MongoDB:", errorMsg);
      return {
        success: false,
        error: errorMsg,
        data: [],
      };
    }
  }

  /**
   * Fetch IT hubs from backend API
   */
  async getItHubs() {
    try {
      const isHealthy = await this.healthCheck();
      if (!isHealthy) {
        throw new Error(
          "Backend API not available. Make sure backend server is running on " +
          API_BASE_URL
        );
      }

      const response = await this.axiosInstance.get<MongoDBResponse<any>>(
        "/api/it-hubs"
      );

      if (response.data.success && response.data.data) {
        return {
          success: true,
          data: response.data.data,
        };
      }

      throw new Error(response.data.error || "Failed to fetch IT hubs");
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : "Unknown error";
      console.error("Failed to fetch IT hubs from MongoDB:", errorMsg);
      return {
        success: false,
        error: errorMsg,
        data: [],
      };
    }
  }

  /**
   * Get API base URL
   */
  getApiUrl(): string {
    return API_BASE_URL;
  }

  /**
   * Get API status
   */
  isConnected(): boolean {
    return this.isApiAvailable;
  }
}

export const mongoService = new MongoDBService();

