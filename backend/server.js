const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Expense Tracker Backend Running 🚀");
});

// GET all expenses
app.get("/expenses", (req, res) => {
  db.query("SELECT * FROM expenses", (err, result) => {
    if (err) {
      console.log(err);
      res.send("Error");
    } else {
      res.json(result);
    }
  });
});

// ADD expense
app.post("/add", (req, res) => {
  const { title, amount, category } = req.body;

  db.query(
    "INSERT INTO expenses (title, amount, category) VALUES (?, ?, ?)",
    [title, amount, category],
    (err) => {
      if (err) {
        console.log(err);
        res.send("Error");
      } else {
        res.send("Expense Added ✅");
      }
    }
  );
});

// DELETE expense
app.delete("/delete/:id", (req, res) => {
  db.query(
    "DELETE FROM expenses WHERE id=?",
    [req.params.id],
    (err) => {
      if (err) {
        console.log(err);
        res.send("Error");
      } else {
        res.send("Deleted ❌");
      }
    }
  );
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});