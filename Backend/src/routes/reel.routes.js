const express = require("express");
const reelRouter = require("express").Router();
const { createReel, getAllReels, likeReel, unlikeReel } = require("../controllers/reel.controller.js")
const identifyUser = require("../middlewares/auth.middleware.js")

const multer = require("multer");
const upload = multer({ storage: multer.memoryStorage() })

reelRouter.post('/', identifyUser, upload.single("video"), createReel);
reelRouter.get('/feed', identifyUser, getAllReels)
reelRouter.post('/like/:reelId', identifyUser, likeReel)
reelRouter.post('/unlike/:reedId', identifyUser, unlikeReel)

module.exports = reelRouter;