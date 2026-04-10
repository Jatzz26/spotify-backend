import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

function TopNav() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center', 
      padding: '16px 24px', 
      background: 'rgba(0,0,0,0.5)',
      backdropFilter: 'blur(10px)',
      position: 'sticky',
      top: 0,
      zIndex: 10
    }}>
      <div>
         {/* Navigation arrows could go here */}
      </div>

      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        {user ? (
          <>
            <div style={{
              background: 'var(--bg-card-hover)',
              padding: '8px 16px',
              borderRadius: '20px',
              fontWeight: 600
            }}>
              {user.username || 'User'}
            </div>
            <button 
              onClick={handleLogout}
              style={{
                background: 'transparent',
                color: 'var(--text-primary)',
                fontWeight: 600,
                border: '1px solid var(--text-secondary)',
                padding: '8px 16px',
                borderRadius: '20px'
              }}
            >
              Log out
            </button>
          </>
        ) : (
          <>
            <Link to="/register" style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>Sign up</Link>
            <Link to="/login" style={{
              background: 'var(--text-primary)',
              color: 'var(--bg-dark)',
              padding: '12px 24px',
              borderRadius: '24px',
              fontWeight: 700
            }}>Log in</Link>
          </>
        )}
      </div>
    </div>
  );
}

export default TopNav;
