const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const mongoose = require("mongoose");

const authRoutes = require("./routes/auth.routes");
const mediaRoutes = require("./routes/media.routes");
const libraryRoutes = require("./routes/library.routes");
const tmdbRoutes = require("./routes/tmdb.routes");
const booksRoutes = require("./routes/books.routes");

const errorHandler = require("./middleware/errorHandler");

require("dotenv").config();

const app = express();

const PORT = process.env.PORT || 5005;

// Middleware
app.use(morgan("dev"));
app.use(cors());
app.use(express.json());

// Routes
app.use("/auth", authRoutes);
app.use("/api/media", mediaRoutes);
app.use("/api/library", libraryRoutes);
app.use("/api/tmdb", tmdbRoutes);
app.use("/api/books", booksRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Media Vault API is running",
  });
});

// Centralized error handling
app.use(errorHandler);

// Connect to MongoDB and start server
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Connected to MongoDB");

    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error);
  });