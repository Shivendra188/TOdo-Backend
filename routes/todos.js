const express = require("express");
const router = express.Router();
const todoController = require("../controllers/todoController");

// Routes
router.get("/", todoController.getTodos);
router.post("/", todoController.addTodo);
router.put("/:id", todoController.updateTodo);
router.delete("/:id", todoController.deleteTodo);
// In routes/todos.js
router.delete("/", async (req, res) => {
  db.query("DELETE FROM todos", (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "🧹 All todos deleted successfully" });
  });
});

module.exports = router;
