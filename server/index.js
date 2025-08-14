import express from "express";
import dotenv from 'dotenv';

// Load environment variables FIRST
dotenv.config();
import cors from "cors";
// Then import other modules that depend on process.env
import { connectDB } from "./db/connectDB.js";
import { connectMySQL } from "./db/connectMySQL.js";
import authRoutes from "./routes/auth.route.js";
import cookieParser from 'cookie-parser';
import User, { syncUserModel } from './models/mysql/user.model.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: "http://localhost:5173", credentials: true}))
app.use(express.json());
app.use(cookieParser());
app.use("/api/auth", authRoutes);

// Improved MongoDB connection with retries
const connectWithRetry = async (fn, maxAttempts = 5, interval = 5000) => {
  let attempts = 0;
  while (attempts < maxAttempts) {
    try {
      await fn();
      return;
    } catch (error) {
      attempts++;
      console.error(`Attempt ${attempts} failed:`, error.message);
      if (attempts < maxAttempts) {
        console.log(`Retrying in ${interval/1000} seconds...`);
        await new Promise(resolve => setTimeout(resolve, interval));
      }
    }
  }
  throw new Error(`Failed after ${maxAttempts} attempts`);
};

app.listen(PORT, async () => {
  try {
    console.log("Server starting...");
    console.log("Current environment variables:", {
      MONGO_URL: process.env.MONGO_URL ? "*****" : "undefined",
      PORT: process.env.PORT
    });

    // Connect to MongoDB with retry
    await connectWithRetry(connectDB);
    
    // Connect to MySQL and sync models if needed
    // await connectMySQL();
    // await syncUserModel();
    
    console.log("Server is running on port:", PORT);
  } catch (error) {
    console.error('Server startup error:', error);
    process.exit(1);
  }
});