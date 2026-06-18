require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");

const movieRoutes = require("./routes/movieroute");
const authRoutes = require("./routes/authrouter");

const passport = require("./config/passport");

const app = express();

connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(passport.initialize());

app.use("/uploads", express.static("uploads"));

app.use("/api/", movieRoutes);
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
    res.send("Movie API is running...");
});



app.use((err, req, res, next) => {
    console.error("Unhandled error:", err);
    res.status(err.status || 500).json({
        message: err.message || "Internal Server Error",
        error: process.env.NODE_ENV !== "production" ? err.stack : undefined
    });
});

app.listen(3002, () => {
    console.log(`Server started`);
});