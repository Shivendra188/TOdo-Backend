const db = require("../db");

// Get all todos
exports.getTodos = (req, res) => {
  db.query("SELECT * FROM todos ORDER BY created_at DESC", (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
};

// Add new todo
exports.addTodo = (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ error: "Title is required" });

  db.query("INSERT INTO todos (title) VALUES (?)", [title], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "✅ Todo added successfully" });
  });
};

// Update todo
exports.updateTodo = (req, res) => {
  const { id } = req.params;
  const { title, completed } = req.body;

  db.query(
    "UPDATE todos SET title=?, completed=? WHERE id=?",
    [title, completed, id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "✅ Todo updated successfully" });
    }
  );
};

// Delete todo
exports.deleteTodo = (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM todos WHERE id=?", [id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "🗑️ Todo deleted successfully" });
  });
};
