import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) { navigate(`/search?q=${search}`); setSearch(''); }
  };

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.brand}>📱 SocialAlpha</Link>
      {user && (
        <form onSubmit={handleSearch} style={styles.searchForm}>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search users..." style={styles.searchInput} />
        </form>
      )}
      <div style={styles.links}>
        {user ? (
          <>
            <Link to="/" style={styles.link}>🏠 Feed</Link>
            <Link to="/explore" style={styles.link}>🔍 Explore</Link>
            <Link to={`/profile/${user._id}`} style={styles.link}>👤 {user.username}</Link>
            <button onClick={() => { logout(); navigate('/login'); }} style={styles.btn}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={styles.link}>Login</Link>
            <Link to="/register" style={styles.link}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

const styles = {
  nav: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.8rem 2rem', background: '#fff', boxShadow: '0 1px 4px rgba(0,0,0,0.1)', position: 'sticky', top: 0, zIndex: 100 },
  brand: { color: '#6c63ff', fontSize: '1.4rem', fontWeight: 'bold', textDecoration: 'none' },
  searchForm: { flex: 1, maxWidth: '300px', margin: '0 2rem' },
  searchInput: { width: '100%', padding: '0.5rem 1rem', border: '1px solid #ddd', borderRadius: '20px', outline: 'none' },
  links: { display: 'flex', gap: '1rem', alignItems: 'center' },
  link: { color: '#333', textDecoration: 'none', fontSize: '0.95rem' },
  btn: { background: '#6c63ff', color: '#fff', border: 'none', padding: '0.4rem 1rem', borderRadius: '4px', cursor: 'pointer' }
};

export default Navbar;
