import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../utils/api';
import toast from 'react-hot-toast';

const INITIAL = { vehicleModel: '', vehicleNumber: '', seatingCapacity: '', rentPerDay: '' };

export default function AddCar() {
  const navigate = useNavigate();
  const [form, setForm]     = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const val = e.target.name === 'vehicleNumber' ? e.target.value.toUpperCase() : e.target.value;
    setForm((f) => ({ ...f, [e.target.name]: val }));
    setErrors((er) => ({ ...er, [e.target.name]: '' }));
  };

  const validate = () => {
    const er = {};
    if (!form.vehicleModel.trim())    er.vehicleModel    = 'Vehicle model is required.';
    if (!form.vehicleNumber.trim())   er.vehicleNumber   = 'Vehicle number is required.';
    if (!form.seatingCapacity || Number(form.seatingCapacity) < 1)
                                       er.seatingCapacity = 'Seating capacity must be ≥ 1.';
    if (!form.rentPerDay || Number(form.rentPerDay) <= 0)
                                       er.rentPerDay      = 'Rent per day must be > 0.';
    return er;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const er = validate();
    if (Object.keys(er).length) { setErrors(er); return; }

    setLoading(true);
    try {
      await api.post('/cars', {
        vehicleModel:    form.vehicleModel,
        vehicleNumber:   form.vehicleNumber,
        seatingCapacity: Number(form.seatingCapacity),
        rentPerDay:      Number(form.rentPerDay),
      });
      toast.success('Car added to your fleet!');
      navigate('/agency/manage-cars');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add car.');
    } finally {
      setLoading(false);
    }
  };

  const F = ({ name, label, type = 'text', placeholder, children }) => (
    <div className="form-group">
      <label className="form-label">{label}</label>
      {children || (
        <input
          className="form-control"
          type={type} name={name}
          value={form[name]} onChange={handleChange}
          placeholder={placeholder}
        />
      )}
      {errors[name] && <span className="form-error">{errors[name]}</span>}
    </div>
  );

  return (
    <main className="page">
      <div className="container">
        <Link to="/agency/manage-cars" className="btn btn-secondary btn-sm mb-3" style={{ display: 'inline-flex' }}>
          ← Back to My Cars
        </Link>

        <div className="card" style={{ maxWidth: 520, margin: '0 auto' }}>
          <div className="auth-header">
            <div className="auth-icon">🚗</div>
            <h1>Add New Car</h1>
            <p>Fill in the details to list a vehicle for rental</p>
          </div>

          <form onSubmit={handleSubmit} className="form-stack">
            <F name="vehicleModel"  label="Vehicle Model"              placeholder="e.g. Hyundai Creta, Maruti Swift" />
            <F name="vehicleNumber" label="Vehicle Number (Reg. Plate)" placeholder="e.g. KA01AB1234" />
            <div className="form-row">
              <F name="seatingCapacity" label="Seating Capacity">
                <select
                  className="form-control"
                  name="seatingCapacity"
                  value={form.seatingCapacity}
                  onChange={handleChange}
                >
                  <option value="">Select…</option>
                  {[2, 4, 5, 6, 7, 8, 9, 10, 12].map((n) => (
                    <option key={n} value={n}>{n} seats</option>
                  ))}
                </select>
                {errors.seatingCapacity && <span className="form-error">{errors.seatingCapacity}</span>}
              </F>
              <F name="rentPerDay" label="Rent Per Day (₹)" type="number" placeholder="e.g. 1500" />
            </div>
            <button type="submit" className="btn btn-primary btn-full mt-1" disabled={loading}>
              {loading ? 'Adding…' : 'Add Car to Fleet'}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
