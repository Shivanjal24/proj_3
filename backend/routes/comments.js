const express = require('express');
const Comment = require('../models/Comment');
const Post = require('../models/Post');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/:postId', protect, async (req, res) => {
  try {
    const comment = await Comment.create({ post: req.params.postId, user: req.user._id, text: req.body.text });
    await Post.findByIdAndUpdate(req.params.postId, { $push: { comments: comment._id } });
    const populated = await comment.populate('user', 'name username avatar');
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete('/:id', protect, async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (comment.user.toString() !== req.user._id.toString())
      return res.status(403).json({ message: 'Not authorized' });
    await Post.findByIdAndUpdate(comment.post, { $pull: { comments: comment._id } });
    await Comment.findByIdAndDelete(req.params.id);
    res.json({ message: 'Comment deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
