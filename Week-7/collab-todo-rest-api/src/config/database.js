import mongoose from "mongoose";

export default async function connectDatabase() {
  const connectionString = process.env.MONGODB_URI;

  if (!connectionString) {
    throw new Error("MONGODB_URI is missing from the environment configuration.");
  }

  mongoose.set("strictQuery", true);
  await mongoose.connect(connectionString);
  console.log(`MongoDB connected: ${mongoose.connection.name}`);
}