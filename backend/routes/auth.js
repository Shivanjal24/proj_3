const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

const router = express.Router();
const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

router.post('/register', async (req, res) => {
  const { name, username, email, password } = req.body;
  try {
    if (await User.findOne({ email })) return res.status(400).json({ message: 'Email already in use' });
    if (await User.findOne({ username })) return res.status(400).json({ message: 'Username taken' });
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, username, email, password: hashed });
    res.status(201).json({ _id: user._id, name: user.name, username: user.username, email: user.email, avatar: user.avatar, bio: user.bio, followers: [], following: [], token: generateToken(user._id) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password)))
      return res.status(400).json({ message: 'Invalid credentials' });
    res.json({ _id: user._id, name: user.name, username: user.username, email: user.email, avatar: user.avatar, bio: user.bio, followers: user.followers, following: user.following, token: generateToken(user._id) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/me', protect, async (req, res) => {
  res.json(req.user);
});

module.exports = router;
