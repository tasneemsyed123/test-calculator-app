const express = require("express");
const path = require("path");
const calc = require("./calc");

const app = express();

app.use(express.static(path.join(__dirname, "../public")));

app.get("/add", (req, res) => {
  const a = parseFloat(req.query.a);
  const b = parseFloat(req.query.b);
  res.json({ result: calc.add(a, b) });
});

app.get("/subtract", (req, res) => {
  const a = parseFloat(req.query.a);
  const b = parseFloat(req.query.b);
  res.json({ result: calc.subtract(a, b) });
});

app.get("/multiply", (req, res) => {
  const a = parseFloat(req.query.a);
  const b = parseFloat(req.query.b);
  res.json({ result: calc.multiply(a, b) });
});

app.get("/divide", (req, res) => {
  const a = parseFloat(req.query.a);
  const b = parseFloat(req.query.b);
  try {
    res.json({ result: calc.divide(a, b) });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Calculator running at http://localhost:${PORT}`);
});

module.exports = app;
