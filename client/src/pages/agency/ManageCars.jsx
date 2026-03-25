import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import toast from 'react-hot-toast';

export default function ManageCars() {
  const [cars,    setCars]    = useState([]);
  const [loading, setLoading] = useState(true);
  const [editId,  setEditId]  = useState(null);
  const [editForm, setEditForm] = useState({});
  const [saving,  setSaving]  = useState(false);

  const fetchCars = async () => {
    try {
      const { data } = await api.get('/cars/my');
      setCars(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCars(); }, []);

  const startEdit = (car) => {
    setEditId(car._id);
    setEditForm({
      vehicleModel:    car.vehicleModel,
      vehicleNumber:   car.vehicleNumber,
      seatingCapacity: car.seatingCapacity,
      rentPerDay:      car.rentPerDay,
      isAvailable:     car.isAvailable,
    });
  };

  const cancelEdit = () => { setEditId(null); setEditForm({}); };

  const handleEditChange = (e) => {
    const { name, value, type, checked } = e.target;
    setEditForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSave = async (carId) => {
    setSaving(true);
    try {
      const { data } = await api.put(`/cars/${carId}`, {
        ...editForm,
        vehicleNumber:   editForm.vehicleNumber.toUpperCase(),
        seatingCapacity: Number(editForm.seatingCapacity),
        rentPerDay:      Number(editForm.rentPerDay),
      });
      setCars((prev) => prev.map((c) => (c._id === carId ? data : c)));
      setEditId(null);
      toast.success('Car updated successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="spinner-wrap"><div className="spinner" /></div>;

  return (
    <main className="page">
      <div className="container">
        <div className="flex-between mb-3">
          <div>
            <h1 className="page-title">My Cars</h1>
            <p className="page-subtitle">{cars.length} car{cars.length !== 1 ? 's' : ''} in your fleet</p>
          </div>
          <Link to="/agency/add-car" className="btn btn-primary">+ Add Car</Link>
        </div>

        {cars.length === 0 ? (
          <div className="empty-state card">
            <div className="empty-icon">🚗</div>
            <h3>No Cars Yet</h3>
            <p>Add your first car to start receiving bookings.</p>
            <Link to="/agency/add-car" className="btn btn-primary mt-2">Add Car</Link>
          </div>
        ) : (
          <div className="card">
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Model</th><th>Number</th><th>Seats</th>
                    <th>Rate/Day</th><th>Status</th><th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {cars.map((car) =>
                    editId === car._id ? (
                      /* ── Inline edit row ── */
                      <tr key={car._id} style={{ background: 'rgba(232,197,71,.04)' }}>
                        <td>
                          <input
                            className="form-control"
                            name="vehicleModel"
                            value={editForm.vehicleModel}
                            onChange={handleEditChange}
                            style={{ minWidth: 140 }}
                          />
                        </td>
                        <td>
                          <input
                            className="form-control"
                            name="vehicleNumber"
                            value={editForm.vehicleNumber}
                            onChange={handleEditChange}
                            style={{ minWidth: 110, textTransform: 'uppercase' }}
                          />
                        </td>
                        <td>
                          <select
                            className="form-control"
                            name="seatingCapacity"
                            value={editForm.seatingCapacity}
                            onChange={handleEditChange}
                            style={{ minWidth: 80 }}
                          >
                            {[2,4,5,6,7,8,9,10,12].map((n) => (
                              <option key={n} value={n}>{n}</option>
                            ))}
                          </select>
                        </td>
                        <td>
                          <input
                            className="form-control"
                            name="rentPerDay"
                            type="number"
                            value={editForm.rentPerDay}
                            onChange={handleEditChange}
                            style={{ minWidth: 90 }}
                          />
                        </td>
                        <td>
                          <label style={{ display: 'flex', alignItems: 'center', gap: '.4rem', cursor: 'pointer' }}>
                            <input
                              type="checkbox"
                              name="isAvailable"
                              checked={editForm.isAvailable}
                              onChange={handleEditChange}
                              style={{ accentColor: 'var(--accent)', width: 16, height: 16 }}
                            />
                            Available
                          </label>
                        </td>
                        <td>
                          <div style={{ display: 'flex', gap: '.5rem' }}>
                            <button className="btn btn-primary btn-sm" onClick={() => handleSave(car._id)} disabled={saving}>
                              {saving ? '…' : 'Save'}
                            </button>
                            <button className="btn btn-ghost btn-sm" onClick={cancelEdit}>Cancel</button>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      /* ── Normal row ── */
                      <tr key={car._id}>
                        <td><strong>{car.vehicleModel}</strong></td>
                        <td>{car.vehicleNumber}</td>
                        <td>{car.seatingCapacity}</td>
                        <td className="text-accent fw-bold">₹{car.rentPerDay.toLocaleString()}</td>
                        <td>
                          {car.isAvailable
                            ? <span className="badge badge-success">Available</span>
                            : <span className="badge badge-warning">Booked</span>}
                        </td>
                        <td>
                          <button className="btn btn-secondary btn-sm" onClick={() => startEdit(car)}>
                            ✏️ Edit
                          </button>
                        </td>
                      </tr>
                    )
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
