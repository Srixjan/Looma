const { followUserController, unfollowUserController } = require('../controllers/user.controller');
const identifyUser = require('../middlewares/auth.middleware');

const userRouter = require('express').Router();


userRouter.post('/follow/:username', identifyUser, followUserController)

userRouter.post('/unfollow/:username', identifyUser, unfollowUserController)

// userRouter.get("/profile", )
// userRouter.get("/status", )
// userRouter.get("/status/accept/:username", )
// userRouter.get("/status/reject/:username", )
// userRouter.get("/suggested", )


module.exports = userRouter;