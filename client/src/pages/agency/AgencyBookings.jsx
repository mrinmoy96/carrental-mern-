import { useEffect, useState } from 'react';
import api from '../../utils/api';

export default function AgencyBookings() {
  const [bookings,  setBookings]  = useState([]);
  const [cars,      setCars]      = useState([]);
  const [filterCar, setFilterCar] = useState('');
  const [loading,   setLoading]   = useState(true);

  /* Fetch agency's own cars for the filter dropdown */
  useEffect(() => {
    api.get('/cars/my').then(({ data }) => setCars(data)).catch(() => {});
  }, []);

  const fetchBookings = async (carId = '') => {
    setLoading(true);
    try {
      const params = carId ? { carId } : {};
      const { data } = await api.get('/bookings/agency', { params });
      setBookings(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBookings(); }, []);

  const handleFilter = (e) => {
    const val = e.target.value;
    setFilterCar(val);
    fetchBookings(val);
  };

  const totalRevenue = bookings.reduce((s, b) => s + b.totalCost, 0);

  return (
    <main className="page">
      <div className="container">
        <div className="flex-between mb-3">
          <div>
            <h1 className="page-title">Bookings</h1>
            <p className="page-subtitle">
              {loading ? 'Loading…' : `${bookings.length} booking${bookings.length !== 1 ? 's' : ''}`}
            </p>
          </div>
        </div>

        {/* Filter */}
        {cars.length > 0 && (
          <div className="card card-sm mb-3" style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <label className="form-label" style={{ margin: 0, whiteSpace: 'nowrap' }}>Filter by Car:</label>
            <select
              className="form-control"
              style={{ maxWidth: 300 }}
              value={filterCar}
              onChange={handleFilter}
            >
              <option value="">— All Cars —</option>
              {cars.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.vehicleModel} ({c.vehicleNumber})
                </option>
              ))}
            </select>
            {filterCar && (
              <button className="btn btn-ghost btn-sm" onClick={() => { setFilterCar(''); fetchBookings(); }}>
                Clear Filter
              </button>
            )}
          </div>
        )}

        {/* Loading */}
        {loading && <div className="spinner-wrap"><div className="spinner" /></div>}

        {/* Empty */}
        {!loading && bookings.length === 0 && (
          <div className="empty-state card">
            <div className="empty-icon">📋</div>
            <h3>No Bookings Yet</h3>
            <p>When customers rent your cars, their details will appear here.</p>
          </div>
        )}

        {/* Table */}
        {!loading && bookings.length > 0 && (
          <div className="card">
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Customer</th>
                    <th>Contact</th>
                    <th>Licence</th>
                    <th>Car</th>
                    <th>Start Date</th>
                    <th>Days</th>
                    <th>End Date</th>
                    <th>Total</th>
                    <th>Booked On</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((b, i) => (
                    <tr key={b._id}>
                      <td className="text-muted" style={{ fontSize: '.78rem' }}>{i + 1}</td>
                      <td><strong>{b.customer?.fullName}</strong></td>
                      <td>
                        <div style={{ fontSize: '.82rem' }}>{b.customer?.email}</div>
                        <div style={{ fontSize: '.75rem' }} className="text-muted">{b.customer?.phone}</div>
                      </td>
                      <td style={{ fontSize: '.82rem' }}>{b.customer?.licenseNo}</td>
                      <td>
                        <div>{b.car?.vehicleModel}</div>
                        <small className="text-muted">{b.car?.vehicleNumber}</small>
                      </td>
                      <td>{new Date(b.startDate).toLocaleDateString('en-IN')}</td>
                      <td>{b.numDays}</td>
                      <td>{new Date(b.endDate).toLocaleDateString('en-IN')}</td>
                      <td className="text-accent fw-bold" style={{ whiteSpace: 'nowrap' }}>
                        ₹{b.totalCost.toLocaleString()}
                      </td>
                      <td className="text-muted" style={{ fontSize: '.75rem', whiteSpace: 'nowrap' }}>
                        {new Date(b.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Revenue footer */}
            <div style={{ borderTop: '1px solid var(--border)', marginTop: '1rem', paddingTop: '1rem', textAlign: 'right' }}>
              <span className="text-muted" style={{ fontSize: '.85rem' }}>
                Total revenue (filtered):
              </span>
              <strong className="text-accent font-head" style={{ fontSize: '1.2rem', marginLeft: '.75rem' }}>
                ₹{totalRevenue.toLocaleString()}
              </strong>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
