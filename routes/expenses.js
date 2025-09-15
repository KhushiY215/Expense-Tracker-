const express = require("express");
const pool = require("../db");

const router = express.Router();

function requireLogin(req, res, next) {
  if (!req.session.userId) return res.redirect("/login.html");
  next();
}

// Get all expenses
router.get("/", requireLogin, async (req, res) => {
  const result = await pool.query("SELECT * FROM expenses WHERE user_id=$1 ORDER BY date DESC", [req.session.userId]);
  res.json(result.rows);
});

// Add expense
router.post("/", requireLogin, async (req, res) => {
  const { title, amount, category, date } = req.body;
  await pool.query(
    "INSERT INTO expenses (user_id, title, amount, category, date) VALUES ($1,$2,$3,$4,$5)",
    [req.session.userId, title, amount, category, date || new Date()]
  );
  res.redirect("/dashboard.html");
});

/*router.get('/chart-data', async (req, res) => {
  try {
      const [rows] = await pool.execute('SELECT amount, category FROM expenses WHERE user_id=$1 ORDER BY date DESC',[req.session.userId]);
      // Process rows to fit Chart.js data structure if needed
      const labels = rows.map(row => row.category);
      const data = rows.map(row => row.amount);
      res.json({ labels, data });
      console.log({ labels, data });
  } catch (error) {
      console.error('Error fetching chart data:', error);
      res.status(500).send('Error fetching data');
  }
});
*/
// Delete expense
router.get("/delete/:id", requireLogin, async (req, res) => {
  await pool.query("DELETE FROM expenses WHERE id=$1 AND user_id=$2", [req.params.id, req.session.userId]);
  res.redirect("/dashboard.html");
});

// Summary
router.get("/summary", requireLogin, async (req, res) => {
  const total = await pool.query("SELECT COALESCE(SUM(amount),0) as total FROM expenses WHERE user_id=$1", [req.session.userId]);
  const byCat = await pool.query("SELECT category, SUM(amount) as total FROM expenses WHERE user_id=$1 GROUP BY category", [req.session.userId]);
  res.json({ total: total.rows[0].total, categories: byCat.rows });
});

module.exports = router;
