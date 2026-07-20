import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../api';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Register = () => {
  const [form, setForm] = useState({ name: '', username: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await API.post('/auth/register', form);
      login(data);
      toast.success('Account created!');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    }
    setLoading(false);
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <h2 style={styles.heading}>📱 SocialAlpha</h2>
        <p style={styles.sub}>Create your account</p>
        {[['name', 'Full Name', 'text'], ['username', 'Username', 'text'], ['email', 'Email', 'email'], ['password', 'Password', 'password']].map(([key, label, type]) => (
          <input key={key} type={type} placeholder={label} value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} required style={styles.input} />
        ))}
        <button type="submit" disabled={loading} style={styles.btn}>{loading ? 'Creating...' : 'Create Account'}</button>
        <p style={styles.text}>Already have an account? <Link to="/login" style={styles.link}>Login</Link></p>
      </form>
    </div>
  );
};

const styles = {
  container: { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: '#f0f2f5', fontFamily: 'sans-serif' },
  form: { background: '#fff', padding: '2.5rem', borderRadius: '12px', boxShadow: '0 2px 12px rgba(0,0,0,0.1)', width: '100%', maxWidth: '400px', display: 'flex', flexDirection: 'column', gap: '1rem' },
  heading: { textAlign: 'center', color: '#6c63ff', margin: '0 0 0.2rem' },
  sub: { textAlign: 'center', color: '#888', margin: 0 },
  input: { padding: '0.7rem 1rem', border: '1px solid #ddd', borderRadius: '8px', fontSize: '1rem', outline: 'none' },
  btn: { background: '#6c63ff', color: '#fff', border: 'none', padding: '0.8rem', borderRadius: '8px', cursor: 'pointer', fontSize: '1rem', fontWeight: '600' },
  text: { textAlign: 'center', margin: 0, fontSize: '0.9rem' },
  link: { color: '#6c63ff', textDecoration: 'none', fontWeight: 'bold' }
};

export default Register;
