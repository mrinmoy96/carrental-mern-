import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar          from './components/Navbar';
import Footer          from './components/Footer';
import ProtectedRoute  from './components/ProtectedRoute';

/* Pages */
import Home             from './pages/Home';
import Cars             from './pages/Cars';
import NotFound         from './pages/NotFound';

/* Auth pages */
import Login            from './pages/auth/Login';
import RegisterCustomer from './pages/auth/RegisterCustomer';
import RegisterAgency   from './pages/auth/RegisterAgency';

/* Agency pages */
import AgencyDashboard  from './pages/agency/Dashboard';
import AddCar           from './pages/agency/AddCar';
import ManageCars       from './pages/agency/ManageCars';
import AgencyBookings   from './pages/agency/AgencyBookings';

export default function App() {
  return (
    <AuthProvider>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />

        <div style={{ flex: 1 }}>
          <Routes>
            {/* Public routes */}
            <Route path="/"    element={<Home />} />
            <Route path="/cars" element={<Cars />} />

            {/* Auth routes */}
            <Route path="/login"      element={<Login />} />
            <Route path="/register/customer" element={<RegisterCustomer />} />
            <Route path="/register/agency"   element={<RegisterAgency />} />

            {/* Agency-only routes */}
            <Route
              path="/agency/dashboard"
              element={
                <ProtectedRoute role="agency">
                  <AgencyDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/agency/add-car"
              element={
                <ProtectedRoute role="agency">
                  <AddCar />
                </ProtectedRoute>
              }
            />
            <Route
              path="/agency/manage-cars"
              element={
                <ProtectedRoute role="agency">
                  <ManageCars />
                </ProtectedRoute>
              }
            />
            <Route
              path="/agency/bookings"
              element={
                <ProtectedRoute role="agency">
                  <AgencyBookings />
                </ProtectedRoute>
              }
            />

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>

        <Footer />
      </div>
    </AuthProvider>
  );
}
