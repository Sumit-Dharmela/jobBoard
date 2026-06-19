import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        Hire<span>Hub</span>
      </Link>

      <ul className="navbar-links">
        <li>
          <Link to="/jobs">Browse Jobs</Link>
        </li>

        {user ? (
          <>
            <li className="nav-user">👤 {user.name}</li>

            {user.role === 'recruiter' && (
              <>
                <li>
                  <Link to="/post-job">Post a Job</Link>
                </li>
                <li>
                  <Link to="/dashboard">Dashboard</Link>
                </li>
              </>
            )}

            {user.role === 'candidate' && (
              <li>
                <Link to="/my-applications">My Applications</Link>
              </li>
            )}

            <li>
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </li>
          </>
        ) : (
          <>
            <li>
              <Link to="/login">Login</Link>
            </li>
            <li>
              <Link to="/register" className="nav-btn">
                Sign Up
              </Link>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
