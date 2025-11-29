import User from '../models/user.model.js';
import Post from '../models/post.model.js';
import Comment from '../models/comment.model.js';

export const activeCheck = async (req, res) => {
    return res.status(200).json({"message": "RUNNING"});
}

export const createPost = async (req, res) => {
    const {token, body} = req.body;

    try {

        const user = await User.findOne({token: token});
        if(!user){
            return res.status(404).json({message: "User not found"});
        }

        if (!body && !req.file) {
            return res.status(400).json({ message: "Post body or media is required" });
        }

        const post = new Post({
            userId: user._id,
            body: body || null,
            media: req.file != undefined ? req.file.filename : null,
            fileType: req.file != undefined ? req.file.mimetype.split("/")[1] : null,
        })

        await post.save();
        return res.status(201).json({message: "Post created"});
        
    } catch (error) {
        return res.status(500).json({message: error.message});
    }
}


export const getAllPosts = async (req, res) => {
  try {
    const { token } = req.query; 

    const user = token ? await User.findOne({ token }).select("_id") : null;

    const posts = await Post.find()
      .populate("userId", "name username email profilePicture")
      .lean(); 

    const formattedPosts = posts.map(post => ({
      ...post,
      likesCount: post.likes.length,
      likedByUser: user
        ? post.likes.some(id => id.toString() === user._id.toString())
        : false,
    }));

    return res.json({ posts: formattedPosts });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};



export const deletePost = async (req, res) => {
    const { token, post_id } = req.body;

    try {
        const user = await User.findOne({ token }).select("_id");
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const post = await Post.findById(post_id);
        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        if (post.userId.toString() !== user._id.toString()) {
            return res.status(403).json({ message: "Forbidden: You can't delete this post" });
        }

        await post.deleteOne();

        return res.status(204).json();
        
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}


export const commentOnPost = async (req, res) => {
    const {token, post_id, commentBody} = req.body;

    try {

        const user = await User.findOne({token}).select("_id");
        if(!user){
            return res.status(404).json({message: "User not found"});
        }

        const post = await Post.findOne({_id: post_id});
        if(!post){
            return res.status(404).json({message: "Post not found"});
        }

        const comment = new Comment({
            userId: user._id,
            postId: post_id,
            body: commentBody
        });

        await comment.save();
        return res.status(201).json({message: "Comment Added"});
        
    } catch (error) {
        return res.status(500).json({message: error.message});
    }
}

export const getCommentsByPost = async (req, res) => {
    const { post_id } = req.query;

    try {
        const post = await Post.findById(post_id);
        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        const comments = await Comment.find({ postId: post_id })
            .populate('userId', 'name username profilePicture');

        return res.json(comments.reverse());
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}


export const deleteComment = async (req, res) => {
    const { token, comment_id } = req.body;

    try {
        const user = await User.findOne({ token }).select("_id");
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const comment = await Comment.findById(comment_id);
        if (!comment) {
            return res.status(404).json({ message: "Comment not found" });
        }

        if (comment.userId.toString() !== user._id.toString()) {
            return res.status(403).json({ message: "Forbidden" });
        }

        await comment.deleteOne();
        return res.status(204).json();  
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

export const toggleLike = async (req, res) => {
  const { token, post_id } = req.body;

  try {
    const user = await User.findOne({ token }).select("_id");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const post = await Post.findById(post_id).select("likes");
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const hasLiked = post.likes.some(
      id => id.toString() === user._id.toString()
    );

    const update = hasLiked
      ? { $pull: { likes: user._id } }
      : { $addToSet: { likes: user._id } };

    const updated = await Post.findByIdAndUpdate(post_id, update, {
      new: true,
      select: "likes",
    });

    return res.status(200).json({
      post_id,
      message: hasLiked ? "Post unliked" : "Post liked",
      likesCount: updated.likes.length,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
