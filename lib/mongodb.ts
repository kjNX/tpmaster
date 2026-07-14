import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI || '';

export default dbConnect;

async function dbConnect() {
    if(MONGODB_URI.length === 0) throw new Error("Please define connection string in MONGODB_URI.")
    await mongoose.connect(MONGODB_URI);
    return mongoose;
}