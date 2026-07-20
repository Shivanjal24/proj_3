# CodeAlpha Social Media Platform

A full-stack social media app built with React, Express.js, and MongoDB.

## Features
- User registration & login (JWT auth)
- Create, view & delete posts (with image support)
- Like / unlike posts
- Comment on posts & delete comments
- Follow / unfollow users
- User profiles with follower/following counts
- Feed (posts from followed users)
- Explore (all posts)
- Search users by name or username
- Edit profile (name, bio, avatar)

## Tech Stack
- **Frontend:** React, React Router, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB + Mongoose
- **Auth:** JWT + bcryptjs

## Setup

### 1. Configure Environment
Edit `backend/.env`:
```
PORT=5001
MONGO_URI=mongodb://localhost:27017/socialmedia
JWT_SECRET=your_secret_key
```

### 2. Start Backend
```bash
cd backend
npm install
npm run dev
```

### 3. Seed Sample Data (optional)
```bash
cd backend
node seed.js
```
Creates 3 users with posts, comments, and follows.
All passwords: `password123`

### 4. Start Frontend
```bash
cd frontend
npm start
```

App runs at: http://localhost:3000
API runs at: http://localhost:5001
