import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../api';

const CreatePost = ({ onPost }) => {
  const { user } = useAuth();
  const [content, setContent] = useState('');
  const [image, setImage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    setLoading(true);
    const { data } = await API.post('/posts', { content, image });
    onPost(data);
    setContent('');
    setImage('');
    setLoading(false);
  };

  const avatar = user?.avatar || `https://ui-avatars.com/api/?name=${user?.name}&background=6c63ff&color=fff`;

  return (
    <div style={styles.card}>
      <div style={styles.top}>
        <img src={avatar} alt="" style={styles.avatar} />
        <textarea value={content} onChange={e => setContent(e.target.value)} placeholder="What's on your mind?" style={styles.textarea} rows={3} />
      </div>
      <div style={styles.bottom}>
        <input value={image} onChange={e => setImage(e.target.value)} placeholder="Image URL (optional)" style={styles.imgInput} />
        <button onClick={handleSubmit} disabled={loading || !content.trim()} style={styles.btn}>{loading ? 'Posting...' : 'Post'}</button>
      </div>
    </div>
  );
};

const styles = {
  card: { background: '#fff', borderRadius: '12px', padding: '1.2rem', marginBottom: '1rem', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' },
  top: { display: 'flex', gap: '0.8rem', marginBottom: '0.8rem' },
  avatar: { width: '42px', height: '42px', borderRadius: '50%', objectFit: 'cover' },
  textarea: { flex: 1, border: '1px solid #eee', borderRadius: '8px', padding: '0.7rem', resize: 'none', fontSize: '0.95rem', outline: 'none', fontFamily: 'inherit' },
  bottom: { display: 'flex', gap: '0.8rem' },
  imgInput: { flex: 1, padding: '0.5rem 1rem', border: '1px solid #ddd', borderRadius: '8px', fontSize: '0.9rem', outline: 'none' },
  btn: { background: '#6c63ff', color: '#fff', border: 'none', padding: '0.5rem 1.5rem', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' }
};

export default CreatePost;
