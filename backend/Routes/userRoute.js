import express from "express";
import signUp from '../controller/signUp.js';
import Profile from '../controller/Profile.js'
import Login from "../controller/Login.js";
import uploadfile,{getFile} from '../controller/posts.js'
import multer from 'multer'
import middleware from '../middleware/authmidlleware.js'
import Follow from "../controller/Follow.js";
import Follower from "../controller/Follower.js";
import { likePost, unlikePost } from "../controller/Likes.js";
import { viewPost } from "../controller/Views.js";
import { addComment, getComments } from "../controller/Comments.js";
import  getFollowingFeed  from "../controller/FollowingFeed.js";
import Unfollow from "../controller/UnFollow.js";
import getUsers from "../controller/getUsers.js";
import { getNews } from "../controller/news.js";
import { getTrendingDetails } from "../controller/TrendingDetails.js";
import { getRecommendations } from "../controller/recommendations.js";
import profileUpload from "../controller/ProfileUpload.js";


import {
  updateProfile,
  uploadProfilePicture
} from "../controller/Profile.js";
import loginLimiter from "../middleware/loginLimiter.js";
import { getTrendingTopics } from "../controller/trending.js";
import {
    getMessages,
    getConversations
} from "../controller/Messages.js";

const router=express.Router();



const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },

    filename: (req, file, cb) => {
        const extension = path.extname(file.originalname).toLowerCase();

        cb(null, `${randomUUID()}${extension}`);
    }
});
function handlePostUpload(req, res, next) {
    upload.single("file")(req, res, (err) => {
        if (err instanceof multer.MulterError) {
            if (err.code === "LIMIT_FILE_SIZE") {
                return res.status(413).json({
                    success: false,
                    message: "Media file must be smaller than 100 MB"
                });
            }

            return res.status(400).json({
                success: false,
                message: err.message
            });
        }

        if (err) {
            return res.status(400).json({
                success: false,
                message: err.message
            });
        }

        next();
    });
}
const upload = multer({ storage });
router.post('/signup',signUp)
router.get("/trending", middleware, getTrendingTopics);
router.get("/news", getNews);
router.post('/login',loginLimiter,Login)
router.post("/upload", middleware, handlePostUpload, uploadfile);
router.get('/getFile',middleware,getFile)
router.get('/profile/:userid',Profile)
router.post('/follow',middleware,Follow)
router.get('/follower',Follower);
router.post('/posts/:postId/view', middleware, viewPost);
router.post('/posts/:postId/like',middleware,likePost);
router.delete('/posts/:postId/like',middleware,unlikePost);
router.post("/posts/:postId/view", middleware, viewPost);
router.post("/posts/:postId/comments", middleware, addComment);
router.get("/posts/:postId/comments", getComments);
router.delete('/follow/:userid', middleware, Unfollow);
router.get("/profile", middleware, getUsers);
router.put("/profile",middleware, updateProfile);
router.get("/messages/:userid", middleware, getMessages);
router.get("/conversations", middleware, getConversations);
router.get(
    "/following-feed",
    middleware,
   getFollowingFeed
);
router.get(
    "/trending/:hashtag",
    middleware,
    getTrendingDetails
);
router.put(
    "/profile/picture",
    middleware,
    profileUpload.single("profilePicture"),
    uploadProfilePicture
);
router.get("/recommendations", middleware, getRecommendations);

// router.get('/chat',Chat)
export default router