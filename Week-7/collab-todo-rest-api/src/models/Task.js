import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "A task title is required."],
      trim: true,
      maxlength: [100, "The title cannot be longer than 100 characters."]
    },
    description: {
      type: String,
      trim: true,
      default: ""
    },
    isCompleted: {
      type: Boolean,
      default: false
    },
    dueDate: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

const Task = mongoose.model("Task", taskSchema);
export default Task;