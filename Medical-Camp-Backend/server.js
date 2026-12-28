const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./db");
const registrationRoutes = require("./routes/registrationRoutes");
const contactRoutes = require("./routes/contactRoutes");

const app = express();

// Middleware
app.use(
  cors({
    origin: ["http://localhost:5173", process.env.FRONTEND_URL],
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"],
  }),
);
app.use(express.json({ limit: "10kb" }));

// Registration API
app.use("/api/registrations", registrationRoutes);
app.use("/api/contact", contactRoutes);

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
