import { NavLink } from 'react-router-dom';
import { Home, Search, Library, PlusSquare } from 'lucide-react';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

function Sidebar() {
  const { user } = useContext(AuthContext);

  return (
    <div className="sidebar">
      <div className="sidebar-box">
        <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <Home size={24} />
          <span>Home</span>
        </NavLink>
        <NavLink to="/search" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <Search size={24} />
          <span>Search</span>
        </NavLink>
      </div>
      <div className="sidebar-box" style={{ flex: 1 }}>
        <div className="nav-link" style={{ marginBottom: '16px' }}>
          <Library size={24} />
          <span>Your Library</span>
        </div>
        
        {user?.role === 'artist' && (
          <NavLink to="/upload" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} style={{ marginTop: 'auto' }}>
            <PlusSquare size={24} />
            <span>Upload Music</span>
          </NavLink>
        )}
      </div>
    </div>
  );
}

export default Sidebar;
