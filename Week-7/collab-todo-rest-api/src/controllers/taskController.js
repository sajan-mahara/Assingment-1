import mongoose from "mongoose";
import Task from "../models/Task.js";

const allowedFields = ["title", "description", "isCompleted", "dueDate"];

function checkId(id) {
  return mongoose.isValidObjectId(id);
}

export async function createTask(req, res) {
  const { title, description, isCompleted, dueDate } = req.body ?? {};

  if (typeof title !== "string" || !title.trim()) {
    return res.status(400).json({ success: false, message: "Title is required." });
  }

  const task = await Task.create({ title, description, isCompleted, dueDate });
  return res.status(201).json({ success: true, data: task });
}

export async function getTasks(req, res) {
  const filter = {};

  if (req.query.completed !== undefined) {
    if (!["true", "false"].includes(req.query.completed)) {
      return res.status(400).json({
        success: false,
        message: "The completed filter must be either true or false."
      });
    }
    filter.isCompleted = req.query.completed === "true";
  }

  const tasks = await Task.find(filter).sort({ createdAt: -1 });
  return res.status(200).json({
    success: true,
    count: tasks.length,
    data: tasks
  });
}

export async function getTask(req, res) {
  if (!checkId(req.params.id)) {
    return res.status(400).json({ success: false, message: "The supplied task ID is invalid." });
  }

  const task = await Task.findById(req.params.id);
  if (!task) {
    return res.status(404).json({ success: false, message: "Task was not found." });
  }

  return res.status(200).json({ success: true, data: task });
}

export async function updateTask(req, res) {
  if (!checkId(req.params.id)) {
    return res.status(400).json({ success: false, message: "The supplied task ID is invalid." });
  }

  const updates = {};
  for (const field of allowedFields) {
    if (Object.prototype.hasOwnProperty.call(req.body ?? {}, field)) {
      updates[field] = req.body[field];
    }
  }

  if (Object.keys(updates).length === 0) {
    return res.status(400).json({
      success: false,
      message: "Provide at least one supported field to update."
    });
  }

  if (Object.prototype.hasOwnProperty.call(updates, "title") &&
      (typeof updates.title !== "string" || !updates.title.trim())) {
    return res.status(400).json({ success: false, message: "Title cannot be empty." });
  }

  const task = await Task.findByIdAndUpdate(
    req.params.id,
    updates,
    { new: true, runValidators: true }
  );

  if (!task) {
    return res.status(404).json({ success: false, message: "Task was not found." });
  }

  return res.status(200).json({ success: true, data: task });
}

export async function deleteTask(req, res) {
  if (!checkId(req.params.id)) {
    return res.status(400).json({ success: false, message: "The supplied task ID is invalid." });
  }

  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) {
    return res.status(404).json({ success: false, message: "Task was not found." });
  }

  return res.status(204).send();
}