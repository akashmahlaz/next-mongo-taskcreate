// models/Task.js
import { time } from "console";
import mongoose from "mongoose";

const TaskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
   
  },
}, { timestamps: true });

export default mongoose.models.Task || mongoose.model("Task", TaskSchema);
