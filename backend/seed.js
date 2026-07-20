const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
dotenv.config();

const User = require('./models/User');
const Post = require('./models/Post');
const Comment = require('./models/Comment');

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await Comment.deleteMany();
  await Post.deleteMany();
  await User.deleteMany();

  const hashed = await bcrypt.hash('password123', 10);

  const users = await User.insertMany([
    { name: 'Alice Johnson', username: 'alice', email: 'alice@example.com', password: hashed, bio: 'Frontend developer & coffee lover ☕', avatar: 'https://i.pravatar.cc/150?img=1' },
    { name: 'Bob Smith', username: 'bob', email: 'bob@example.com', password: hashed, bio: 'Backend engineer | Open source enthusiast', avatar: 'https://i.pravatar.cc/150?img=3' },
    { name: 'Carol White', username: 'carol', email: 'carol@example.com', password: hashed, bio: 'UI/UX Designer 🎨', avatar: 'https://i.pravatar.cc/150?img=5' },
  ]);

  // Make alice follow bob and carol
  await User.findByIdAndUpdate(users[0]._id, { following: [users[1]._id, users[2]._id] });
  await User.findByIdAndUpdate(users[1]._id, { followers: [users[0]._id] });
  await User.findByIdAndUpdate(users[2]._id, { followers: [users[0]._id] });

  const posts = await Post.insertMany([
    { user: users[0]._id, content: 'Just launched my new portfolio website! 🚀 Built with React and Node.js. Check it out!', image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600' },
    { user: users[1]._id, content: 'MongoDB aggregation pipelines are incredibly powerful once you get the hang of them. 💪' },
    { user: users[2]._id, content: 'Working on a new design system. Consistency is key! 🎨', image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600' },
    { user: users[0]._id, content: 'Beautiful morning for a walk! Nature always recharges me. 🌿' },
  ]);

  const comment = await Comment.create({ post: posts[0]._id, user: users[1]._id, text: 'Looks amazing! Great work 🔥' });
  await Post.findByIdAndUpdate(posts[0]._id, { $push: { comments: comment._id }, $push: { likes: users[1]._id } });

  console.log('✅ Database seeded!');
  console.log('Test accounts (password: password123):');
  users.forEach(u => console.log(` - ${u.email}`));
  process.exit();
};

seed().catch(err => { console.error(err); process.exit(1); });
