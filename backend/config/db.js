import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

let mongoServer = null;

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI;

    try {
      const conn = await mongoose.connect(uri);
      console.log(`MongoDB Connected: ${conn.connection.host}`);
      return;
    } catch (err) {
      console.log('Standard MongoDB connection failed. Falling back to in-memory MongoDB...');
    }

    // Fallback to in-memory MongoDB for development
    mongoServer = await MongoMemoryServer.create();
    const memUri = mongoServer.getUri();

    const conn = await mongoose.connect(memUri);
    console.log(`In-Memory MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Database Error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
