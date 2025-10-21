
const express = require("express");
const router = express.Router();
const Todo = require("../models/Todo");

// ✅ Get all todos by userId
router.get("/:userId", async (req, res) => {
  try {
    const userId = req.params.userId;
    console.log("📥 Fetching todos for:", userId);

    const todos = await Todo.find({ userId });
    res.status(200).json(todos);
  } catch (err) {
    console.error("❌ Error fetching todos:", err.message);
    res.status(500).json({ message: "Failed to fetch todos", error: err.message });
  }
});

// ✅ Add new todo
router.post("/", async (req, res) => {
  try {
    const { title, userId } = req.body;

    if (!title || !userId) {
      return res.status(400).json({ message: "Title and userId are required" });
    }

    const todo = new Todo({ title, userId });
    await todo.save();

    console.log("✅ Todo created:", todo);
    res.status(201).json(todo);
  } catch (err) {
    console.error("❌ Error creating todo:", err.message);
    res.status(400).json({ message: "Failed to create todo", error: err.message });
  }
});

// ✅ Delete todo
router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    console.log("🗑️ Deleting todo:", id);

    await Todo.findByIdAndDelete(id);
    res.status(200).json({ message: "Todo deleted" });
  } catch (err) {
    console.error("❌ Error deleting todo:", err.message);
    res.status(500).json({ message: "Failed to delete todo", error: err.message });
  }
});

module.exports = router;
