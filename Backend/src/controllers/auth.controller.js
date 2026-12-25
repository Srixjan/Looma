const crypto = require("crypto");
const userModel = require("../models/user.model.js")
const jwt = require("jsonwebtoken");

async function registerController(req, res) {
    const { username, email, password, bio, profileImage } = req.body;
    
    const isUserAlreadyExists = await userModel.findOne({
        $or: [{username}, {email}]
    })

    if(isUserAlreadyExists) {
        return res.status(409).json({
            message: "User already exists " + (isUserAlreadyExists.email == email ? "Email already exists "  : "Username already exists")
        })
    }

    const hash = crypto.createHash("sha256").update(password).digest("hex");

    const user = await userModel.create({
        username,
        email,
        bio,
        profileImage,
        password: hash
    })

    const token = jwt.sign(
        { id: user._id},
        process.env.JWT_SECRET,
        {expiresIn: "1d"}
    )

    res.cookie("token", token);

    res.status(201).json({
        message: "User registered Successfully",
        user: {
            email: user.email,
            username: user.username,
            bio: user.bio,
            profileImage: user.profileImage
        }
    })
}

async function loginController(req, res) {
    const { username, email, password, bio, profileImage } = req.body;

    const user = await userModel.findOne({
        $or: [
            { username }, { email }
        ]
    })

    if (!user) {
        return res.status(404).json({
            message: "User not found!"
        })
    }


    const hash = crypto.createHash("sha256").update(password).digest("hex");

    const isPasswordValid = hash === user.password;

    if (!isPasswordValid) {
        res.status(401).json({
            message: "Password is Invalid"
        })
    }

    const token = jwt.sign(
        { id: user._id, username: user.username },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    )

    res.cookie("token", token);

    res.status(200).json({
        message: "User logged in Successfully",
        user: {
            email: user.email,
            username: user.username,
            bio: user.bio,
            profileImage: user.profileImage,
            token
        }
    })
}

module.exports = {
    registerController,
    loginController
}