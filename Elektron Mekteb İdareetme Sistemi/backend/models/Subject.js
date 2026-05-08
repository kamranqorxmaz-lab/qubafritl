import mongoose from "mongoose";

const subjectSchema = new mongoose.Schema({
  name: String,
  teacher: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
});

export default mongoose.model("Subject", subjectSchema);