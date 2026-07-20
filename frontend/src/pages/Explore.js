import { useState, useEffect } from 'react';
import API from '../api';
import PostCard from '../components/PostCard';

const Explore = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/posts/explore').then(({ data }) => setPosts(data)).finally(() => setLoading(false));
  }, []);

  const handleDelete = (id) => setPosts(posts.filter(p => p._id !== id));

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>🔍 Explore</h2>
      {loading ? <p style={styles.msg}>Loading...</p> :
        posts.length === 0 ? <p style={styles.msg}>No posts yet.</p> :
        posts.map(p => <PostCard key={p._id} post={p} onDelete={handleDelete} />)
      }
    </div>
  );
};

const styles = {
  container: { maxWidth: '600px', margin: '2rem auto', padding: '0 1rem', fontFamily: 'sans-serif' },
  heading: { marginBottom: '1.5rem' },
  msg: { textAlign: 'center', color: '#888', padding: '2rem' }
};

export default Explore;
