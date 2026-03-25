import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import api from '../utils/api';
import toast from 'react-hot-toast';

export default function CarCard({ car, onBooked }) {
  const { isLoggedIn, isCustomer, isAgency } = useAuth();
  const navigate = useNavigate();

  const [numDays,    setNumDays]    = useState('');
  const [startDate,  setStartDate]  = useState('');
  const [loading,    setLoading]    = useState(false);

  const today      = new Date().toISOString().split('T')[0];
  const totalCost  = numDays ? (car.rentPerDay * Number(numDays)).toLocaleString() : null;

  const handleBook = async (e) => {
    e.preventDefault();
    if (!isLoggedIn) {
      navigate('/login');
      return;
    }
    if (isAgency) {
      toast.error('Agencies cannot book cars.');
      return;
    }
    if (!startDate || !numDays) {
      toast.error('Please select a start date and number of days.');
      return;
    }

    setLoading(true);
    try {
      await api.post('/bookings', { carId: car._id, startDate, numDays: Number(numDays) });
      toast.success(`🎉 Car booked! ₹${totalCost} for ${numDays} day(s).`);
      if (onBooked) onBooked(car._id);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="car-card">
      <div className="car-card-head">
        <div>
          <div className="car-model">{car.vehicleModel}</div>
          <div className="car-agency-name">
            {car.agency?.agencyName || 'Agency'}
          </div>
        </div>
        <div className="car-price">
          ₹{car.rentPerDay.toLocaleString()}<span>/day</span>
        </div>
      </div>

      <div className="car-body">
        <div className="car-meta">
          <div className="meta-item">
            <span>🪪</span>
            <span>{car.vehicleNumber}</span>
          </div>
          <div className="meta-item">
            <span>💺</span>
            <span>{car.seatingCapacity} seats</span>
          </div>
        </div>

        {/* Customer booking form */}
        {isCustomer && (
          <form className="booking-form" onSubmit={handleBook}>
            <div className="form-group">
              <label className="form-label">Start Date</label>
              <input
                className="form-control"
                type="date"
                min={today}
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Number of Days</label>
              <select
                className="form-control"
                value={numDays}
                onChange={(e) => setNumDays(e.target.value)}
                required
              >
                <option value="">Select days…</option>
                {Array.from({ length: 30 }, (_, i) => i + 1).map((d) => (
                  <option key={d} value={d}>{d} day{d > 1 ? 's' : ''}</option>
                ))}
              </select>
            </div>
            {totalCost && (
              <div className="cost-preview">Total: ₹{totalCost}</div>
            )}
            <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
              {loading ? 'Booking…' : '🚗 Rent This Car'}
            </button>
          </form>
        )}

        {/* Guest prompt */}
        {!isLoggedIn && (
          <button
            className="btn btn-secondary btn-full"
            onClick={() => navigate('/login')}
          >
            Login to Rent
          </button>
        )}

        {/* Agency view */}
        {isAgency && (
          <div
            className="btn btn-ghost btn-full"
            style={{ cursor: 'default', opacity: 0.5 }}
          >
            Agencies cannot book cars
          </div>
        )}
      </div>
    </div>
  );
}
