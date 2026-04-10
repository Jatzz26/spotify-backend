import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
      <div style={{
        background: 'var(--bg-card)',
        padding: '48px',
        borderRadius: '8px',
        width: '100%',
        maxWidth: '450px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      }}>
        <h1 style={{ fontSize: '32px', fontWeight: 700, marginBottom: '32px' }} className="gradient-text">Log in to Spotify</h1>
        
        {error && <div style={{ color: '#e22134', marginBottom: '16px', background: 'rgba(226,33,52,0.1)', padding: '12px', borderRadius: '4px', width: '100%', textAlign: 'center' }}>{error}</div>}
        
        <form onSubmit={handleSubmit} style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '14px', fontWeight: 700 }}>Email address</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              required
              style={{
                width: '100%', padding: '14px', borderRadius: '4px', border: '1px solid #727272',
                background: 'var(--bg-darker)', color: 'white', fontSize: '16px'
              }}
            />
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '14px', fontWeight: 700 }}>Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              required
              style={{
                width: '100%', padding: '14px', borderRadius: '4px', border: '1px solid #727272',
                background: 'var(--bg-darker)', color: 'white', fontSize: '16px'
              }}
            />
          </div>
          
          <button type="submit" style={{
            background: 'var(--spotify-green)', color: 'black', padding: '16px',
            borderRadius: '32px', fontSize: '16px', fontWeight: 700, marginTop: '16px',
            transition: 'transform 0.1s ease'
          }}
          onMouseEnter={(e) => e.target.style.background = 'var(--spotify-green-hover)'}
          onMouseLeave={(e) => e.target.style.background = 'var(--spotify-green)'}
          >Log In</button>
        </form>

        <div style={{ marginTop: '32px', width: '100%', borderTop: '1px solid #282828', paddingTop: '32px', textAlign: 'center', color: 'var(--text-secondary)' }}>
          Don't have an account? <Link to="/register" style={{ color: 'white', textDecoration: 'underline' }}>Sign up for Spotify</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
