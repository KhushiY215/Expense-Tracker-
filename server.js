const express = require("express");
const session = require("express-session");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static("public"));

app.use(session({
  secret: "supersecret",
  resave: false,
  saveUninitialized: false
}));

const authRoutes = require("./routes/auth");
const expenseRoutes = require("./routes/expenses");

console.log("authRoutes =", authRoutes);
console.log("expenseRoutes =", expenseRoutes);


app.use("/auth", authRoutes);
app.use("/expenses", expenseRoutes);

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "views/index.html"));
  });

app.get("/login.html", (req, res) => {
    res.sendFile(path.join(__dirname, "views/login.html"));
  });
  
  app.get('/chart-data', async (req, res) => {
    try {
        const [rows] = await pool.execute('SELECT amount  FROM expense');
        // Process rows to fit Chart.js data structure if needed
        const labels = rows.map(row => row.amount);
        const data = rows.map(row => row.amount);
        res.json({ labels, data });
    } catch (error) {
        console.error('Error fetching chart data:', error);
        res.status(500).send('Error fetching data');
    }
});

  app.get("/dashboard.html", (req, res) => {
    res.sendFile(path.join(__dirname, "views/dashboard.html"));
  });
app.listen(5000, () => console.log("🚀 Server running on http://localhost:5000"));
