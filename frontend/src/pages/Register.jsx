import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

function Register() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [error, setError] = useState('');
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(username, email, password, role);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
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
        <h1 style={{ fontSize: '32px', fontWeight: 700, marginBottom: '32px' }} className="gradient-text">Sign up for free</h1>
        
        {error && <div style={{ color: '#e22134', marginBottom: '16px', background: 'rgba(226,33,52,0.1)', padding: '12px', borderRadius: '4px', width: '100%', textAlign: 'center' }}>{error}</div>}
        
        <form onSubmit={handleSubmit} style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '14px', fontWeight: 700 }}>What's your email?</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email."
              required
              style={{
                width: '100%', padding: '14px', borderRadius: '4px', border: '1px solid #727272',
                background: 'var(--bg-darker)', color: 'white', fontSize: '16px'
              }}
            />
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '14px', fontWeight: 700 }}>Create a password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password."
              required
              style={{
                width: '100%', padding: '14px', borderRadius: '4px', border: '1px solid #727272',
                background: 'var(--bg-darker)', color: 'white', fontSize: '16px'
              }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '14px', fontWeight: 700 }}>What should we call you?</label>
            <input 
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter a profile name."
              required
              style={{
                width: '100%', padding: '14px', borderRadius: '4px', border: '1px solid #727272',
                background: 'var(--bg-darker)', color: 'white', fontSize: '16px'
              }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '14px', fontWeight: 700 }}>Role</label>
            <select 
              value={role}
              onChange={(e) => setRole(e.target.value)}
              style={{
                width: '100%', padding: '14px', borderRadius: '4px', border: '1px solid #727272',
                background: 'var(--bg-darker)', color: 'white', fontSize: '16px'
              }}
            >
              <option value="user">User</option>
              <option value="artist">Artist</option>
            </select>
          </div>
          
          <button type="submit" style={{
            background: 'var(--spotify-green)', color: 'black', padding: '16px',
            borderRadius: '32px', fontSize: '16px', fontWeight: 700, marginTop: '16px',
            transition: 'transform 0.1s ease'
          }}
          onMouseEnter={(e) => e.target.style.background = 'var(--spotify-green-hover)'}
          onMouseLeave={(e) => e.target.style.background = 'var(--spotify-green)'}
          >Sign Up</button>
        </form>

        <div style={{ marginTop: '32px', width: '100%', borderTop: '1px solid #282828', paddingTop: '32px', textAlign: 'center', color: 'var(--text-secondary)' }}>
          Have an account? <Link to="/login" style={{ color: 'white', textDecoration: 'underline' }}>Log in</Link>
        </div>
      </div>
    </div>
  );
}

export default Register;
