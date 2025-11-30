require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const connectDB = require("./src/config/db");
const authRoutes = require("./src/routes/auth");
const pRoutes = require("./src/routes/products");
const oRoutes = require("./src/routes/orders");
const uRoutes = require("./src/routes/users");
const cRoutes = require("./src/routes/contact");
const errorHandler = require("./src/middleware/errorHandler");

const app = express();
app.use(express.json());
app.use(cors({ origin: process.env.FRONTEND_URL || "*" }));
app.use(morgan("dev"));

// DB
connectDB(process.env.MONGO_URI);

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", pRoutes);
app.use("/api/orders", oRoutes);
app.use("/api/users", uRoutes);
app.use("/api/contact", cRoutes);

// Health
app.get("/", (req, res) => res.send("GamerRefuge API running"));

// Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
