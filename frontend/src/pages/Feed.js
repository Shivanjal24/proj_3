import { useState, useEffect } from 'react';
import API from '../api';
import PostCard from '../components/PostCard';
import CreatePost from '../components/CreatePost';

const Feed = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/posts/feed').then(({ data }) => setPosts(data)).finally(() => setLoading(false));
  }, []);

  const handlePost = (newPost) => setPosts([newPost, ...posts]);
  const handleDelete = (id) => setPosts(posts.filter(p => p._id !== id));

  return (
    <div style={styles.container}>
      <div style={styles.feed}>
        <CreatePost onPost={handlePost} />
        {loading ? <p style={styles.msg}>Loading...</p> :
          posts.length === 0 ? <p style={styles.msg}>No posts yet. Follow some users or create a post!</p> :
          posts.map(p => <PostCard key={p._id} post={p} onDelete={handleDelete} />)
        }
      </div>
    </div>
  );
};

const styles = {
  container: { maxWidth: '600px', margin: '2rem auto', padding: '0 1rem', fontFamily: 'sans-serif' },
  feed: { width: '100%' },
  msg: { textAlign: 'center', color: '#888', padding: '2rem' }
};

export default Feed;
