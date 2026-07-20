import { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import API from '../api';

const Search = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const location = useLocation();
  const query = new URLSearchParams(location.search).get('q') || '';

  useEffect(() => {
    if (!query) return;
    setLoading(true);
    API.get(`/users/search?q=${query}`).then(({ data }) => setResults(data)).finally(() => setLoading(false));
  }, [query]);

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Search results for "{query}"</h2>
      {loading ? <p style={styles.msg}>Searching...</p> :
        results.length === 0 ? <p style={styles.msg}>No users found.</p> :
        results.map(u => (
          <Link to={`/profile/${u._id}`} key={u._id} style={styles.card}>
            <img src={u.avatar || `https://ui-avatars.com/api/?name=${u.name}&background=6c63ff&color=fff`} alt="" style={styles.avatar} />
            <div>
              <p style={styles.name}>{u.name}</p>
              <p style={styles.username}>@{u.username}</p>
              {u.bio && <p style={styles.bio}>{u.bio}</p>}
            </div>
          </Link>
        ))
      }
    </div>
  );
};

const styles = {
  container: { maxWidth: '600px', margin: '2rem auto', padding: '0 1rem', fontFamily: 'sans-serif' },
  heading: { marginBottom: '1.5rem' },
  card: { display: 'flex', alignItems: 'center', gap: '1rem', background: '#fff', padding: '1rem 1.2rem', borderRadius: '12px', marginBottom: '0.8rem', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', textDecoration: 'none', color: 'inherit' },
  avatar: { width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover' },
  name: { fontWeight: '600', margin: 0 },
  username: { color: '#6c63ff', margin: '0.2rem 0 0', fontSize: '0.88rem' },
  bio: { color: '#888', margin: '0.2rem 0 0', fontSize: '0.85rem' },
  msg: { textAlign: 'center', color: '#888', padding: '2rem' }
};

export default Search;
