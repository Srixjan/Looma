const postModel = require("../models/post.model.js")
const ImageKit = require("@imagekit/nodejs")
const { toFile } = require("@imagekit/nodejs")
const likeModel = require("../models/like.model.js")

const imagekit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY
})

async function createPostController(req, res) {
    const file = await imagekit.files.upload({
        file: await toFile(Buffer.from(req.file.transfer), 'file'),
        filename: file.url,
        folder: "Looma"
    })

    const post = await postModel.create({
        caption: req.body.caption,
        imgUrl: file.url,
        user: req.user.id
    })

    res.status(200).json({
        message: "Post created successfully",
        post
    })
}

async function getPostController(req, res) {
    const posts = await postModel.find({
        user: req.user.id
    })

    res.status(200).json({
        message: "Post fetched successfully",
        posts
    })
}

async function getPostDetailsController(req, res) {
    const postId = req.params.postId

    const post = await postModel.findById(postId)

    if(!post) {
        return res.status(404).json({
            message: "Post not found"
        })
    }

    const isValidUser = post.user.toString() === req.user.id
}