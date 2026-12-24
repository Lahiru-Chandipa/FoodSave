
import mongoose from "mongoose";
import { env } from "../config/env.js";

/**
 * Establishes a connection to the FoodSave MongoDB database.
 */
export const connectDatabase = async (): Promise<void> => {
  const mongoUri = env.MONGODB_URI;

  if (!mongoUri) {
    throw new Error(
      "MONGODB_URI is missing. Please configure it in server/.env.",
    );
  }

  try {
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 10000,
    });

    console.log("MongoDB connected successfully.");
    console.log(`Database: ${mongoose.connection.name}`);
  } catch (error) {
    console.error("MongoDB connection failed.");

    throw error;
  }
};

/**
 * Closes the MongoDB connection gracefully.
 */
export const disconnectDatabase = async (): Promise<void> => {
  if (mongoose.connection.readyState === 0) {
    return;
  }

  await mongoose.disconnect();

  console.log("MongoDB disconnected successfully.");
};
