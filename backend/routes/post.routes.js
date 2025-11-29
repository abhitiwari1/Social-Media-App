import {Router} from "express";
import { activeCheck, commentOnPost, createPost, deleteComment, deletePost, getAllPosts, getCommentsByPost, toggleLike } from "../controllers/post.controller.js";
import multer from 'multer';

const router = Router();


const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    },
});

const upload = multer({storage: storage});

router.get("/", activeCheck);
router.route("/post").post(upload.single("media"), createPost);
router.route("/posts").get(getAllPosts);
router.route("/delete_post").delete(deletePost);

// Comments
router.route("/comments_on_post").post(commentOnPost);
router.route("/get_comments").get(getCommentsByPost);
router.route("/delete_comments").delete(deleteComment);

// Likes
router.route("/toggle_like").put(toggleLike);
export default router;