import mongoose from "mongoose";
type MongooseCache = { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null };
const globalWithMongoose = globalThis as unknown as { mongoose?: MongooseCache };
const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
    throw new Error("Please define the MONGODB_URI environment variable inside .env.local");
}
const cached: MongooseCache = globalWithMongoose.mongoose ?? { conn: null, promise: null };
if (!globalWithMongoose.mongoose) {
    globalWithMongoose.mongoose = cached;
}
async function dbConnect() {
    if(cached.conn) {
        return cached.conn;
    }
    if(!cached.promise) {
        const opts = {
            bufferCommands: false,
        };
        cached.promise = mongoose.connect(MONGODB_URI as string, opts).then((mongoose) => {
            return mongoose;
        });
    }
    try {
        cached.conn = await cached.promise;
        console.log("MongoDB connected");
        return cached.conn;

    }catch (error) {
        cached.promise = null;
        console.error("MongoDB connection error:", error);
        throw error;
    }

  
}
export default dbConnect;