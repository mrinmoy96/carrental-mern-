import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import toast from 'react-hot-toast';

export default function Navbar() {
  const { isLoggedIn, isAgency, isCustomer, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully.');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <NavLink to="/" className="navbar-brand">
        <span>◈</span> DriveAway
      </NavLink>

      <ul className="nav-links">
        <li>
          <NavLink to="/cars" className={({ isActive }) => isActive ? 'active' : ''}>
            Available Cars
          </NavLink>
        </li>

        {isAgency && (
          <>
            <li>
              <NavLink to="/agency/dashboard" className={({ isActive }) => isActive ? 'active' : ''}>
                Dashboard
              </NavLink>
            </li>
            <li>
              <NavLink to="/agency/add-car" className={({ isActive }) => isActive ? 'active' : ''}>
                Add Car
              </NavLink>
            </li>
            <li>
              <NavLink to="/agency/manage-cars" className={({ isActive }) => isActive ? 'active' : ''}>
                My Cars
              </NavLink>
            </li>
            <li>
              <NavLink to="/agency/bookings" className={({ isActive }) => isActive ? 'active' : ''}>
                Bookings
              </NavLink>
            </li>
          </>
        )}

        {!isLoggedIn && (
          <>
            <li>
              <NavLink to="/login" className={({ isActive }) => isActive ? 'active' : ''}>
                Login
              </NavLink>
            </li>
            <li>
              <NavLink to="/register/customer" className="btn-nav">
                Register
              </NavLink>
            </li>
          </>
        )}

        {isLoggedIn && (
          <li>
            <button onClick={handleLogout} className="btn-nav" style={{ border: 'none', cursor: 'pointer' }}>
              Logout
            </button>
          </li>
        )}
      </ul>

      {isLoggedIn && (
        <div className="nav-user">
          <span>{isAgency ? '🏢' : '👤'}</span>
          <span>{isAgency ? user?.agencyName : user?.fullName}</span>
        </div>
      )}
    </nav>
  );
}
