const express = require("express");
const dotenv = require("dotenv");
const path = require("path");
const expressLayouts = require("express-ejs-layouts");
// const cookieParser = require('cookie-parser'); // optional

// Import sequelize
const sequelize = require("./config/db"); // ← add this

// Create express app
const app = express();

// Load environment variables
dotenv.config();

app.use(expressLayouts);
app.set("layout", "./layouts/dashboard");
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Static files
app.use(express.static(path.join(__dirname, "public")));
app.use('/uploads', express.static('uploads'));
// Parse JSON and URL-encoded data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// app.use(cookieParser()); // optional

// Student routes
const studentRoute = require("./routes/student");
app.use("/", studentRoute); // mount routes

// Test DB connection and sync
(async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Database connected");
    await sequelize.sync({ alter: true });
    console.log("✅ Tables synced");
    // Start server
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () =>
      console.log(`🚀 Server running on http://localhost:${PORT}`)
    );
  } catch (err) {
    console.error("❌ Database connection error:", err);
  }
})();
