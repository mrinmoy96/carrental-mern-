import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import StatCard from '../../components/StatCard';
import api from '../../utils/api';

export default function AgencyDashboard() {
  const { user } = useAuth();
  const [stats,    setStats]    = useState(null);
  const [recent,   setRecent]   = useState([]);
  const [loading,  setLoading]  = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [{ data: statsData }, { data: bookings }] = await Promise.all([
          api.get('/bookings/stats'),
          api.get('/bookings/agency'),
        ]);
        setStats(statsData);
        setRecent(bookings.slice(0, 5));
      } catch {
        setStats({ totalCars: 0, availableCars: 0, totalBookings: 0, totalRevenue: 0 });
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  if (loading) return <div className="spinner-wrap"><div className="spinner" /></div>;

  return (
    <main className="page">
      <div className="container">
        {/* Header */}
        <div className="flex-between mb-3">
          <div>
            <h1 className="page-title">Dashboard</h1>
            <p className="page-subtitle">Welcome back, {user?.agencyName}</p>
          </div>
          <Link to="/agency/add-car" className="btn btn-primary">+ Add New Car</Link>
        </div>

        {/* Stats */}
        <div className="stats-grid">
          <StatCard num={stats.totalCars}     label="Total Cars" />
          <StatCard num={stats.availableCars} label="Available" />
          <StatCard num={stats.totalBookings} label="Bookings" />
          <StatCard num={`₹${stats.totalRevenue.toLocaleString()}`} label="Revenue" />
        </div>

        {/* Quick Links */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '2.5rem' }}>
          {[
            { to: '/agency/add-car',    icon: '🚗', label: 'Add New Car' },
            { to: '/agency/manage-cars',icon: '🔧', label: 'Manage Cars' },
            { to: '/agency/bookings',   icon: '📋', label: 'View Bookings' },
          ].map(({ to, icon, label }) => (
            <Link key={to} to={to} className="card card-sm" style={{ textAlign: 'center', cursor: 'pointer', transition: 'border-color .2s' }}
              onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--accent)'}
              onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--border)'}
            >
              <div style={{ fontSize: '1.8rem', marginBottom: '.5rem' }}>{icon}</div>
              <div className="font-head" style={{ fontWeight: 700 }}>{label}</div>
            </Link>
          ))}
        </div>

        {/* Recent Bookings */}
        <div className="card">
          <div className="flex-between mb-2">
            <h2 className="font-head" style={{ fontSize: '1.15rem' }}>Recent Bookings</h2>
            <Link to="/agency/bookings" className="btn btn-secondary btn-sm">View All</Link>
          </div>

          {recent.length === 0 ? (
            <p className="text-muted text-center" style={{ padding: '2rem' }}>No bookings yet.</p>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Customer</th><th>Car</th><th>Start</th><th>Days</th><th>Total</th><th>Booked On</th>
                  </tr>
                </thead>
                <tbody>
                  {recent.map((b) => (
                    <tr key={b._id}>
                      <td>{b.customer?.fullName}</td>
                      <td>
                        <div>{b.car?.vehicleModel}</div>
                        <small className="text-muted">{b.car?.vehicleNumber}</small>
                      </td>
                      <td>{new Date(b.startDate).toLocaleDateString('en-IN')}</td>
                      <td>{b.numDays}</td>
                      <td className="text-accent fw-bold">₹{b.totalCost.toLocaleString()}</td>
                      <td className="text-muted" style={{ fontSize: '.78rem' }}>
                        {new Date(b.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
