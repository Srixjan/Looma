const { createPostController, getPostController, getPostDetailsController, likePostController} = require("../controllers/post.controller.js")
const postRouter = require("express").Router();
const multer = require("multer");
const upload = require({ storage: multer.memoryStorage() })
const identifyUser = require("../middlewares/auth.middleware.js")

postRouter.get("/", upload.single("image", identifyUser, createPostController))

postRouter.get("/", identifyUser, getPostController)

postRouter.post("/like/:postId", identifyUser, getPostDetailsController)

postRouter.get("/details/:postId", identifyUser, likePostController)

module.exports = postRouter;