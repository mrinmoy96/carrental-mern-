import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import toast from 'react-hot-toast';

const INITIAL = { fullName: '', email: '', phone: '', licenseNo: '', password: '', confirmPassword: '' };

export default function RegisterCustomer() {
  const { registerCustomer, isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const [form, setForm]     = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  if (isLoggedIn) { navigate('/'); return null; }

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setErrors((er) => ({ ...er, [e.target.name]: '' }));
  };

  const validate = () => {
    const er = {};
    if (!form.fullName.trim())               er.fullName  = 'Full name is required.';
    if (!/\S+@\S+\.\S+/.test(form.email))   er.email     = 'Valid email is required.';
    if (!/^\d{10}$/.test(form.phone))        er.phone     = 'Phone must be 10 digits.';
    if (!form.licenseNo.trim())              er.licenseNo = 'Licence number is required.';
    if (form.password.length < 6)            er.password  = 'Password must be at least 6 characters.';
    if (form.password !== form.confirmPassword) er.confirmPassword = 'Passwords do not match.';
    return er;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const er = validate();
    if (Object.keys(er).length) { setErrors(er); return; }

    setLoading(true);
    try {
      await registerCustomer({
        fullName: form.fullName, email: form.email,
        phone: form.phone, licenseNo: form.licenseNo,
        password: form.password,
      });
      toast.success('Account created! Welcome to DriveAway 🎉');
      navigate('/cars');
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

  const F = ({ name, label, type = 'text', placeholder }) => (
    <div className="form-group">
      <label className="form-label">{label}</label>
      <input
        className="form-control"
        type={type} name={name} value={form[name]}
        onChange={handleChange} placeholder={placeholder}
      />
      {errors[name] && <span className="form-error">{errors[name]}</span>}
    </div>
  );

  return (
    <div className="auth-page">
      <div className="auth-card card">
        <div className="auth-header">
          <div className="auth-icon">👤</div>
          <h1>Create Account</h1>
          <p>Register as a customer to start booking</p>
        </div>

        <div className="auth-tabs">
          <span className="auth-tab active">Customer</span>
          <Link to="/register/agency" className="auth-tab">Agency</Link>
          <Link to="/login"           className="auth-tab">Login</Link>
        </div>

        {errors.global && <div className="alert alert-error mb-2">{errors.global}</div>}

        <form onSubmit={handleSubmit} className="form-stack">
          <F name="fullName"  label="Full Name"           placeholder="Rahul Sharma" />
          <div className="form-row">
            <F name="email"   label="Email"               placeholder="you@email.com" type="email" />
            <F name="phone"   label="Phone (10 digits)"   placeholder="9876543210" />
          </div>
          <F name="licenseNo" label="Driving Licence No." placeholder="DL-0120110012345" />
          <div className="form-row">
            <F name="password"        label="Password"         type="password" placeholder="Min. 6 chars" />
            <F name="confirmPassword" label="Confirm Password" type="password" placeholder="Repeat password" />
          </div>
          <button type="submit" className="btn btn-primary btn-full mt-1" disabled={loading}>
            {loading ? 'Creating account…' : 'Create Account'}
          </button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Login here</Link>
        </p>
      </div>
    </div>
  );
}
