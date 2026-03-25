import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import toast from 'react-hot-toast';

const INITIAL = { agencyName: '', email: '', phone: '', address: '', password: '', confirmPassword: '' };

export default function RegisterAgency() {
  const { registerAgency, isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const [form, setForm]     = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  if (isLoggedIn) { navigate('/'); return null; }

  const handleChange = (e) => {
    // setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setForm(prev => ({ ...prev, field: e.target.value }));
    setErrors((er) => ({ ...er, [e.target.name]: '' }));
  };

  const validate = () => {
    const er = {};
    if (!form.agencyName.trim())            er.agencyName = 'Agency name is required.';
    if (!/\S+@\S+\.\S+/.test(form.email)) er.email      = 'Valid email is required.';
    if (!/^\d{10}$/.test(form.phone))       er.phone      = 'Phone must be 10 digits.';
    if (!form.address.trim())               er.address    = 'Address is required.';
    if (form.password.length < 6)           er.password   = 'Password must be at least 6 characters.';
    if (form.password !== form.confirmPassword) er.confirmPassword = 'Passwords do not match.';
    return er;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const er = validate();
    if (Object.keys(er).length) { setErrors(er); return; }

    setLoading(true);
    try {
      await registerAgency({
        agencyName: form.agencyName, email: form.email,
        phone: form.phone, address: form.address,
        password: form.password,
      });
      toast.success('Agency registered! Welcome to DriveAway 🎉');
      navigate('/agency/dashboard');
    } catch (err) {
      const msg = err.response?.data?.message || 'Registration failed.';
      const apiErrs = err.response?.data?.errors;
      if (apiErrs) {
        const map = {};
        apiErrs.forEach((e) => { map[e.path] = e.msg; });
        setErrors(map);
      } else {
        setErrors({ global: msg });
      }
    } finally {
      setLoading(false);
    }
  };

  const F = ({ name, label, type = 'text', placeholder, rows }) => (
    <div className="form-group">
      <label className="form-label">{label}</label>
      {rows ? (
        <textarea
          className="form-control"
          name={name} value={form[name]}
          onChange={handleChange} placeholder={placeholder}
          rows={rows}
        />
      ) : (
        <input
          className="form-control"
          type={type} name={name} value={form[name]}
          onChange={handleChange} placeholder={placeholder}
        />
      )}
      {errors[name] && <span className="form-error">{errors[name]}</span>}
    </div>
  );

  return (
    <div className="auth-page">
      <div className="auth-card card">
        <div className="auth-header">
          <div className="auth-icon">🏢</div>
          <h1>Agency Registration</h1>
          <p>List your fleet and manage bookings</p>
        </div>

        <div className="auth-tabs">
          <Link to="/register/customer" className="auth-tab">Customer</Link>
          <span className="auth-tab active">Agency</span>
          <Link to="/login"             className="auth-tab">Login</Link>
        </div>

        {errors.global && <div className="alert alert-error mb-2">{errors.global}</div>}

        <form onSubmit={handleSubmit} className="form-stack">
          <F name="agencyName" label="Agency / Business Name" placeholder="DriveEasy Rentals" />
          <div className="form-row">
            <F name="email" label="Business Email" placeholder="agency@email.com" type="email" />
            <F name="phone" label="Phone (10 digits)"  placeholder="9876543210" />
          </div>
          <F name="address" label="Business Address" placeholder="Full address" rows={2} />
          <div className="form-row">
            <F name="password"        label="Password"         type="password" placeholder="Min. 6 chars" />
            <F name="confirmPassword" label="Confirm Password" type="password" placeholder="Repeat password" />
          </div>
          <button type="submit" className="btn btn-primary btn-full mt-1" disabled={loading}>
            {loading ? 'Registering…' : 'Register Agency'}
          </button>
        </form>

        <p className="auth-footer">
          Already registered? <Link to="/login">Login here</Link>
        </p>
      </div>
    </div>
  );
}
