const Comment = require("../models/Comment");

// Add Comment
exports.addComment = async (req, res) => {
  try {
    const { text, post } = req.body;

    const comment = await Comment.create({
      text,
      post,
      user: req.user.id,
    });

    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Comments
exports.getComments = async (req, res) => {
  try {
    const comments = await Comment.find({
      post: req.params.postId,
    }).populate("user", "name");

    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};