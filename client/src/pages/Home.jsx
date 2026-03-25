import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import api from '../utils/api';

export default function Home() {
  const { isLoggedIn, isAgency, isCustomer } = useAuth();
  const [stats, setStats] = useState({ cars: 0, agencies: 0, bookings: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get('/cars');
        setStats((s) => ({ ...s, cars: data.length }));
      } catch {}
    };
    fetchStats();
  }, []);

  return (
    <main>
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <div className="hero-eyebrow">🚗 Premium Car Rentals</div>
          <h1 className="hero-title">
            Find Your<br /><span>Perfect Ride</span>
          </h1>
          <p className="hero-desc">
            Browse {stats.cars > 0 ? stats.cars : ''} available vehicles from trusted agencies.
            Transparent pricing, no hidden fees.
          </p>
          <div className="hero-actions">
            <Link to="/cars" className="btn btn-primary">Browse Cars</Link>
            {!isLoggedIn && (
              <Link to="/register/customer" className="btn btn-secondary">Create Account</Link>
            )}
            {isAgency && (
              <Link to="/agency/add-car" className="btn btn-secondary">+ Add Car</Link>
            )}
          </div>
        </div>
      </section>

      {/* Info Cards */}
      <section style={{ paddingBottom: '5rem' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            <div className="card">
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>👤</div>
              <h3 className="font-head mb-1" style={{ fontSize: '1.1rem' }}>For Customers</h3>
              <p className="text-muted mb-2" style={{ fontSize: '.9rem' }}>
                Register as a customer to browse and book cars from our network of agencies.
              </p>
              <Link to="/register/customer" className="btn btn-secondary btn-sm">
                Customer Registration →
              </Link>
            </div>

            <div className="card">
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🏢</div>
              <h3 className="font-head mb-1" style={{ fontSize: '1.1rem' }}>For Agencies</h3>
              <p className="text-muted mb-2" style={{ fontSize: '.9rem' }}>
                List your fleet and manage customer bookings with an agency dashboard.
              </p>
              <Link to="/register/agency" className="btn btn-secondary btn-sm">
                Agency Registration →
              </Link>
            </div>

            <div className="card">
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🔍</div>
              <h3 className="font-head mb-1" style={{ fontSize: '1.1rem' }}>Browse Without Login</h3>
              <p className="text-muted mb-2" style={{ fontSize: '.9rem' }}>
                Explore all available cars without an account. Login only to book.
              </p>
              <Link to="/cars" className="btn btn-secondary btn-sm">
                View All Cars →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
