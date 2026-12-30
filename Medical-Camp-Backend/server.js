const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./db");
const registrationRoutes = require("./routes/registrationRoutes");
const contactRoutes = require("./routes/contactRoutes");
const adminRoutes = require("./routes/adminRoutes");

const app = express();

// Middleware
const allowedOrigins = [
  "http://localhost:5173",
  "https://medical-camp-frontend-iota.vercel.app",
];

app.use(
  cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);
app.use(express.json({ limit: "10kb" }));

// Registration API
app.use("/api/registrations", registrationRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/admin", adminRoutes);

// Home route
app.get("/", (req, res) => {
  res.send("Medical Camp Backend is running!");
});

// 404 Error Handler
app.use((req, res) => {
  res.status(404).json({
    message: "API route not found!",
  });
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
