const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

dotenv.config();

connectDB();

const app = express();

app.use(cors());

// Increased body size limit because image upload is being saved as base64 string
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Main test route
app.get("/", (req, res) => {
  res.send("Sawar Bazar API is running...");
});

// API routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/horses", require("./routes/horseRoutes"));
app.use("/api/equipment", require("./routes/equipmentRoutes"));
app.use("/api/trainers", require("./routes/trainerRoutes"));
app.use("/api/vets", require("./routes/vetRoutes"));
app.use("/api/supplies", require("./routes/supplyRoutes"));
app.use("/api/medicines", require("./routes/medicineRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});