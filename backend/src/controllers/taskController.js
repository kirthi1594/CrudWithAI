import Task from "../models/Task.js";
import axios from "axios";

const AI_URL = process.env.AI_SERVICE_URL || "http://localhost:7000";

export const createTask = async (req, res) => {
  try {
    const { title, description, priority, status } = req.body;
    const task = await Task.create({ title, description, priority, status });
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ error: "Task not found" });
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateTask = async (req, res) => {
  try {
    const updates = req.body;
    const task = await Task.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!task) return res.status(404).json({ error: "Task not found" });
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ error: "Task not found" });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const classifyTask = async (req, res) => {
  try {
    const { description } = req.body;
    const resp = await axios.post(`${AI_URL}/predict`, { description }, { timeout: 5000 });
    return res.json(resp.data);
  } catch (err) {
    console.error("AI classify error:", err?.message || err);
    return res.status(500).json({ error: "AI service unavailable" });
  }
};