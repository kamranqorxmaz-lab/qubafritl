import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB qoşuldu");
  } catch (e) {
    console.error("❌ DB xətası:", e.message);
    process.exit(1);
  }
};