const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const movieRoutes = require("./routes/movie");             // API từ bên ngoài
const localMovieRoutes = require("./routes/localMovie");   // API từ MongoDB/JSON
const authRoutes = require("./routes/auth");               // Login/Logout
const { authenticate } = require("./middleware/auth");

const app = express();
const PORT = process.env.PORT || 8000;

// ===== Middleware =====
app.use(cors());
app.use(express.json());

// ===== Kết nối MongoDB =====
mongoose.connect("mongodb://localhost:27017/movie-app", {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

// ===== Routes =====
app.use("/api/auth", authRoutes);                          // Login/Logout
app.use("/api/movies", authenticate, movieRoutes);         // Có xác thực
app.use("/api/local-movies", localMovieRoutes);            // Không xác thực

// ===== 404 fallback =====
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// ===== Start server =====
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
