const express = require("express");
const authRouter = require("./routes/auth.routes.js")
// const postRouter = require("./routes/post.routes.js")
// const userRouter = require("./routes/user.routes.js")
// const reelRouter = require("./routes/reel.routes.js")
const cookieParser = require("cookie-parser");
const app = express();

app.use(cookieParser());
app.use(express.json());

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Backend is running"
    })
})

app.use("/api/auth", authRouter);
// app.use("/api/post", postRouter);
// app.use("/api/user", userRouter);
// app.use("/api/reel", reelRouter);

module.exports = app;