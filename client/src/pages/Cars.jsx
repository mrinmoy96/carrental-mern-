import { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import CarCard from '../components/CarCard';
import api from '../utils/api';

export default function Cars() {
  const { isLoggedIn, isAgency } = useAuth();
  const [cars, setCars]     = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCars = async () => {
    try {
      const { data } = await api.get('/cars');
      setCars(data);
    } catch {
      setCars([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCars(); }, []);

  /* Remove booked car from list */
  const handleBooked = (carId) => {
    setCars((prev) => prev.filter((c) => c._id !== carId));
  };

  return (
    <main className="page">
      <div className="container">
        {/* Header */}
        <div className="flex-between mb-3">
          <div>
            <h1 className="page-title">Available Cars</h1>
            <p className="page-subtitle">
              {loading ? 'Loading…' : `${cars.length} car${cars.length !== 1 ? 's' : ''} ready to rent`}
            </p>
          </div>
        </div>

        {/* Info banners */}
        {!isLoggedIn && (
          <div className="alert alert-info mb-3">
            💡 <strong>Want to rent?</strong> — Login or create an account to book any car below.
          </div>
        )}
        {isAgency && (
          <div className="alert alert-warn mb-3">
            🏢 <strong>Agency view</strong> — You are logged in as an agency. Only customers can book cars.
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="spinner-wrap"><div className="spinner" /></div>
        )}

        {/* Empty */}
        {!loading && cars.length === 0 && (
          <div className="empty-state card">
            <div className="empty-icon">🚗</div>
            <h3>No Cars Available</h3>
            <p>All cars are currently booked. Check back soon!</p>
          </div>
        )}

        {/* Grid */}
        {!loading && cars.length > 0 && (
          <div className="car-grid">
            {cars.map((car) => (
              <CarCard key={car._id} car={car} onBooked={handleBooked} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
