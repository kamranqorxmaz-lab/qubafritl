import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  date: Date,
  present: Boolean
});

export default mongoose.model("Attendance", attendanceSchema);