const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const todoRoutes = require("./routes/todos");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());
app.use("/api/todos", todoRoutes);

app.get("/", (req, res) => {
  res.send("✅ Todo API is running!");
});

app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
