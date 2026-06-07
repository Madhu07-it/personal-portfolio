
const express = require("express");

const app = express();

app.use(express.static("frontend"));

app.get("/", (req, res) => {
  res.send("Portfolio Server Running");
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});