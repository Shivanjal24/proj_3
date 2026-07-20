import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import API from '../api';
import { useAuth } from '../context/AuthContext';
import PostCard from '../components/PostCard';
import { toast } from 'react-toastify';

const Profile = () => {
  const { id } = useParams();
  const { user, updateUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [isFollowing, setIsFollowing] = useState(false);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: '', bio: '', avatar: '' });
  const isOwn = user?._id === id;

  useEffect(() => {
    API.get(`/users/${id}`).then(({ data }) => {
      const { posts: userPosts, ...profileData } = data;
      setProfile(profileData);
      setPosts(userPosts);
      setIsFollowing(profileData.followers?.some(f => f._id === user?._id));
      setForm({ name: profileData.name, bio: profileData.bio, avatar: profileData.avatar });
    });
  }, [id]);

  const handleFollow = async () => {
    const { data } = await API.put(`/users/${id}/follow`);
    setIsFollowing(data.following);
    setProfile(prev => ({
      ...prev,
      followers: data.following
        ? [...prev.followers, { _id: user._id, name: user.name, username: user.username }]
        : prev.followers.filter(f => f._id !== user._id)
    }));
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    const { data } = await API.put('/users/profile', form);
    setProfile(prev => ({ ...prev, ...data }));
    updateUser(data);
    setEditing(false);
    toast.success('Profile updated!');
  };

  const handleDelete = (postId) => setPosts(posts.filter(p => p._id !== postId));

  if (!profile) return <p style={styles.msg}>Loading...</p>;

  const avatar = profile.avatar || `https://ui-avatars.com/api/?name=${profile.name}&background=6c63ff&color=fff&size=128`;

  return (
    <div style={styles.container}>
      <div style={styles.profileCard}>
        <img src={avatar} alt="" style={styles.avatar} />
        <div style={styles.info}>
          <h2 style={styles.name}>{profile.name}</h2>
          <p style={styles.username}>@{profile.username}</p>
          <p style={styles.bio}>{profile.bio || 'No bio yet.'}</p>
          <div style={styles.stats}>
            <span><strong>{posts.length}</strong> Posts</span>
            <span><strong>{profile.followers?.length || 0}</strong> Followers</span>
            <span><strong>{profile.following?.length || 0}</strong> Following</span>
          </div>
          {isOwn ? (
            <button onClick={() => setEditing(!editing)} style={styles.editBtn}>✏️ Edit Profile</button>
          ) : (
            <button onClick={handleFollow} style={{ ...styles.followBtn, background: isFollowing ? '#eee' : '#6c63ff', color: isFollowing ? '#333' : '#fff' }}>
              {isFollowing ? 'Unfollow' : 'Follow'}
            </button>
          )}
        </div>
      </div>

      {editing && (
        <form onSubmit={handleEditSubmit} style={styles.editForm}>
          <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Name" style={styles.input} />
          <input value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })} placeholder="Bio" style={styles.input} />
          <input value={form.avatar} onChange={e => setForm({ ...form, avatar: e.target.value })} placeholder="Avatar URL" style={styles.input} />
          <div style={styles.editBtns}>
            <button type="submit" style={styles.saveBtn}>Save</button>
            <button type="button" onClick={() => setEditing(false)} style={styles.cancelBtn}>Cancel</button>
          </div>
        </form>
      )}

      <h3 style={styles.postsHeading}>Posts</h3>
      {posts.length === 0 ? <p style={styles.msg}>No posts yet.</p> :
        posts.map(p => <PostCard key={p._id} post={{ ...p, user: profile }} onDelete={handleDelete} />)
      }
    </div>
  );
};

const styles = {
  container: { maxWidth: '650px', margin: '2rem auto', padding: '0 1rem', fontFamily: 'sans-serif' },
  profileCard: { background: '#fff', borderRadius: '12px', padding: '2rem', display: 'flex', gap: '2rem', alignItems: 'flex-start', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', marginBottom: '1.5rem', flexWrap: 'wrap' },
  avatar: { width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover' },
  info: { flex: 1 },
  name: { margin: '0 0 0.2rem', fontSize: '1.4rem' },
  username: { color: '#6c63ff', margin: '0 0 0.5rem' },
  bio: { color: '#555', margin: '0 0 1rem' },
  stats: { display: 'flex', gap: '1.5rem', marginBottom: '1rem', fontSize: '0.95rem' },
  editBtn: { background: '#f0f0f0', border: 'none', padding: '0.5rem 1.2rem', borderRadius: '8px', cursor: 'pointer', fontWeight: '500' },
  followBtn: { background: '#6c63ff', color: '#fff', border: 'none', padding: '0.5rem 1.5rem', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' },
  editForm: { background: '#fff', borderRadius: '12px', padding: '1.5rem', marginBottom: '1.5rem', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', display: 'flex', flexDirection: 'column', gap: '0.8rem' },
  input: { padding: '0.6rem 1rem', border: '1px solid #ddd', borderRadius: '8px', fontSize: '0.95rem' },
  editBtns: { display: 'flex', gap: '0.8rem' },
  saveBtn: { background: '#6c63ff', color: '#fff', border: 'none', padding: '0.5rem 1.5rem', borderRadius: '8px', cursor: 'pointer' },
  cancelBtn: { background: '#eee', border: 'none', padding: '0.5rem 1.5rem', borderRadius: '8px', cursor: 'pointer' },
  postsHeading: { marginBottom: '1rem' },
  msg: { textAlign: 'center', color: '#888', padding: '2rem' }
};

export default Profile;
