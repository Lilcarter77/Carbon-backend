const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");

const User = require("./models/User");

// Route imports
const tipRoutes = require("./routes/tips.routes");
const goalRoutes = require("./routes/goal.routes");
const authRoutes = require("./routes/auth.routes");
const activityRoutes = require("./routes/activity.routes");
const achievementRoutes = require("./routes/achievement.routes");
const userRoutes = require("./routes/user.routes");
const offsetRoutes = require("./routes/offset.routes");

// Email utility import
const sendEmail = require("./utils/sendEmail");

// Initialiser Express
const app = express();

// Connect to DB
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads")); // Serve profile pictures

// ================================
// ROUTES DE TEST
// ================================
app.get("/api/test-user", async (req, res) => {
  try {
    const user = new User({
      name: "Test User",
      email: "test@example.com",
      password: "123456",
      hasLoggedIn: true,
      goal: 120,
      weeklyGoal: 60,
      isVerified: true
    });

    await user.save();
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================================
// ROUTES PRINCIPALES
// ================================
app.use("/api/tips", tipRoutes);
app.use("/api/goals", goalRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/activities", activityRoutes);
app.use("/api/achievements", achievementRoutes);
app.use("/api/users", userRoutes);
app.use("/api/offset", offsetRoutes);

// ================================
// TEST EMAIL ROUTE (TEMPORARY)
// ================================
app.get("/test-mail", async (req, res) => {
  try {
    const info = await sendEmail(
      "subhashree.s237@gmail.com", 
      "Local Brevo SMTP Test",
      "If you received this, Brevo SMTP works locally."
    );

    res.send("Mail sent: " + info.messageId);
  } catch (err) {
    console.error("TEST MAIL ERROR:", err);
    res.status(500).send(err.message);
  }
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
