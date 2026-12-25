const express = require("express");
const authRouter = require("../src/routes/auth.routes.js")
const postRouter = require("../src/routes/post.routes.js")
// const userRouter = require("../src/routes/user.routes.js")
const cookieParser = require("cookie-parser");
const app = express();

app.use(cookieParser());
app.use(express.json());

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Backend is running!"
    })
})

app.use("/api/auth", authRouter);
app.use("/api/post", postRouter);
// app.use("/api/users", userRouter);

module.exports = app;