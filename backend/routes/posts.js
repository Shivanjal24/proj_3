const express = require('express');
const Post = require('../models/Post');
const Comment = require('../models/Comment');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Feed: posts from followed users + own posts
router.get('/feed', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const ids = [...user.following, req.user._id];
    const posts = await Post.find({ user: { $in: ids } })
      .populate('user', 'name username avatar')
      .populate({ path: 'comments', populate: { path: 'user', select: 'name username avatar' } })
      .sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/explore', protect, async (req, res) => {
  try {
    const posts = await Post.find()
      .populate('user', 'name username avatar')
      .populate({ path: 'comments', populate: { path: 'user', select: 'name username avatar' } })
      .sort({ createdAt: -1 }).limit(30);
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', protect, async (req, res) => {
  try {
    const post = await Post.create({ user: req.user._id, content: req.body.content, image: req.body.image || '' });
    const populated = await post.populate('user', 'name username avatar');
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/:id/like', protect, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    const liked = post.likes.includes(req.user._id);
    if (liked) {
      post.likes.pull(req.user._id);
    } else {
      post.likes.push(req.user._id);
    }
    await post.save();
    res.json({ likes: post.likes.length, liked: !liked });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete('/:id', protect, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (post.user.toString() !== req.user._id.toString())
      return res.status(403).json({ message: 'Not authorized' });
    await Comment.deleteMany({ post: req.params.id });
    await Post.findByIdAndDelete(req.params.id);
    res.json({ message: 'Post deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
