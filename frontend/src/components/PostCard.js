import { useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const PostCard = ({ post, onDelete }) => {
  const { user } = useAuth();
  const [likes, setLikes] = useState(post.likes.length);
  const [liked, setLiked] = useState(post.likes.includes(user?._id));
  const [comments, setComments] = useState(post.comments || []);
  const [commentText, setCommentText] = useState('');
  const [showComments, setShowComments] = useState(false);

  const handleLike = async () => {
    const { data } = await API.put(`/posts/${post._id}/like`);
    setLikes(data.likes);
    setLiked(data.liked);
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    const { data } = await API.post(`/comments/${post._id}`, { text: commentText });
    setComments([...comments, data]);
    setCommentText('');
  };

  const handleDeleteComment = async (commentId) => {
    await API.delete(`/comments/${commentId}`);
    setComments(comments.filter(c => c._id !== commentId));
  };

  const handleDeletePost = async () => {
    if (!window.confirm('Delete this post?')) return;
    await API.delete(`/posts/${post._id}`);
    toast.success('Post deleted');
    onDelete(post._id);
  };

  const avatar = post.user?.avatar || `https://ui-avatars.com/api/?name=${post.user?.name}&background=6c63ff&color=fff`;

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <Link to={`/profile/${post.user?._id}`} style={styles.userLink}>
          <img src={avatar} alt="" style={styles.avatar} />
          <div>
            <p style={styles.name}>{post.user?.name}</p>
            <p style={styles.username}>@{post.user?.username}</p>
          </div>
        </Link>
        <div style={styles.headerRight}>
          <span style={styles.time}>{new Date(post.createdAt).toLocaleDateString()}</span>
          {user?._id === post.user?._id && <button onClick={handleDeletePost} style={styles.deleteBtn}>🗑</button>}
        </div>
      </div>

      <p style={styles.content}>{post.content}</p>
      {post.image && <img src={post.image} alt="post" style={styles.postImg} />}

      <div style={styles.actions}>
        <button onClick={handleLike} style={{ ...styles.actionBtn, color: liked ? '#e94560' : '#666' }}>
          {liked ? '❤️' : '🤍'} {likes}
        </button>
        <button onClick={() => setShowComments(!showComments)} style={styles.actionBtn}>
          💬 {comments.length}
        </button>
      </div>

      {showComments && (
        <div style={styles.commentsSection}>
          {comments.map(c => (
            <div key={c._id} style={styles.comment}>
              <img src={c.user?.avatar || `https://ui-avatars.com/api/?name=${c.user?.name}&background=6c63ff&color=fff`} alt="" style={styles.commentAvatar} />
              <div style={styles.commentBody}>
                <span style={styles.commentUser}>@{c.user?.username}</span>
                <span style={styles.commentText}> {c.text}</span>
              </div>
              {user?._id === c.user?._id && <button onClick={() => handleDeleteComment(c._id)} style={styles.deleteBtn}>✕</button>}
            </div>
          ))}
          <form onSubmit={handleComment} style={styles.commentForm}>
            <input value={commentText} onChange={e => setCommentText(e.target.value)} placeholder="Write a comment..." style={styles.commentInput} />
            <button type="submit" style={styles.commentBtn}>Post</button>
          </form>
        </div>
      )}
    </div>
  );
};

const styles = {
  card: { background: '#fff', borderRadius: '12px', padding: '1.2rem', marginBottom: '1rem', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.8rem' },
  userLink: { display: 'flex', alignItems: 'center', gap: '0.7rem', textDecoration: 'none', color: 'inherit' },
  avatar: { width: '42px', height: '42px', borderRadius: '50%', objectFit: 'cover' },
  name: { fontWeight: '600', margin: 0, fontSize: '0.95rem' },
  username: { color: '#888', margin: 0, fontSize: '0.82rem' },
  headerRight: { display: 'flex', alignItems: 'center', gap: '0.5rem' },
  time: { color: '#aaa', fontSize: '0.8rem' },
  deleteBtn: { background: 'none', border: 'none', cursor: 'pointer', color: '#e94560', fontSize: '0.9rem' },
  content: { margin: '0 0 0.8rem', lineHeight: '1.5', color: '#333' },
  postImg: { width: '100%', borderRadius: '8px', marginBottom: '0.8rem', maxHeight: '400px', objectFit: 'cover' },
  actions: { display: 'flex', gap: '1rem', borderTop: '1px solid #f0f0f0', paddingTop: '0.8rem' },
  actionBtn: { background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.95rem', color: '#666' },
  commentsSection: { marginTop: '0.8rem', borderTop: '1px solid #f0f0f0', paddingTop: '0.8rem' },
  comment: { display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' },
  commentAvatar: { width: '28px', height: '28px', borderRadius: '50%', objectFit: 'cover' },
  commentBody: { flex: 1, background: '#f5f5f5', padding: '0.4rem 0.8rem', borderRadius: '12px', fontSize: '0.88rem' },
  commentUser: { fontWeight: '600', color: '#6c63ff' },
  commentText: { color: '#333' },
  commentForm: { display: 'flex', gap: '0.5rem', marginTop: '0.5rem' },
  commentInput: { flex: 1, padding: '0.5rem 1rem', border: '1px solid #ddd', borderRadius: '20px', outline: 'none', fontSize: '0.9rem' },
  commentBtn: { background: '#6c63ff', color: '#fff', border: 'none', padding: '0.5rem 1rem', borderRadius: '20px', cursor: 'pointer', fontSize: '0.9rem' }
};

export default PostCard;
