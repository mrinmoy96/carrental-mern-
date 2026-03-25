import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import toast from 'react-hot-toast';

export default function Login() {
  const { login, isLoggedIn } = useAuth();
  const navigate  = useNavigate();
  const location  = useLocation();

  const [form, setForm]     = useState({ email: '', password: '' });
  const [error, setError]   = useState('');
  const [loading, setLoading] = useState(false);

  /* Already logged in */
  if (isLoggedIn) {
    navigate('/');
    return null;
  }

  const from = new URLSearchParams(location.search).get('from') || '/';

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await login(form.email, form.password);
      toast.success(`Welcome back, ${data.role === 'agency' ? data.user.agencyName : data.user.fullName}!`);
      navigate(data.role === 'agency' ? '/agency/dashboard' : (from === '/login' ? '/' : from));
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card card">
        <div className="auth-header">
          <div className="auth-icon">🔑</div>
          <h1>Welcome Back</h1>
          <p>Login as a Customer or Agency</p>
        </div>

        <div className="auth-tabs">
          <Link to="/register/customer" className="auth-tab">Customer</Link>
          <Link to="/register/agency"   className="auth-tab">Agency</Link>
          <span className="auth-tab active">Login</span>
        </div>

        {error && <div className="alert alert-error mb-2">{error}</div>}

        <form onSubmit={handleSubmit} className="form-stack">
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              className="form-control"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="your@email.com"
              autoFocus
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              className="form-control"
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Your password"
              required
            />
          </div>
          <button type="submit" className="btn btn-primary btn-full mt-1" disabled={loading}>
            {loading ? 'Logging in…' : 'Login'}
          </button>
        </form>

        <div className="divider">New here?</div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '.75rem' }}>
          <Link to="/register/customer" className="btn btn-secondary" style={{ justifyContent: 'center', fontSize: '.85rem' }}>
            👤 Customer
          </Link>
          <Link to="/register/agency" className="btn btn-secondary" style={{ justifyContent: 'center', fontSize: '.85rem' }}>
            🏢 Agency
          </Link>
        </div>

        <p className="auth-footer" style={{ marginTop: '1.2rem', fontSize: '.78rem' }}>
          Demo: <code>rahul@example.com</code> / Agency: <code>agency@driveeasy.com</code>
          <br />Password: <code>Password@123</code>
        </p>
      </div>
    </div>
  );
}
