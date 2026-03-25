# DriveAway — Car Rental Agency (MERN Stack)

## Complete Folder Structure

```
carrental-mern/
│
├── server/                            ← Node.js + Express + MongoDB
│   ├── controllers/
│   │   ├── authController.js          ← Register, Login, GetMe
│   │   ├── carController.js           ← Add, Edit, List cars
│   │   └── bookingController.js       ← Book car, Agency bookings, Stats
│   ├── middleware/
│   │   └── auth.js                    ← JWT protect, agencyOnly, customerOnly
│   ├── models/
│   │   ├── Agency.js                  ← Agency schema + bcrypt
│   │   ├── Booking.js                 ← Booking schema
│   │   ├── Car.js                     ← Car schema
│   │   └── Customer.js                ← Customer schema + bcrypt
│   ├── routes/
│   │   ├── auth.js                    ← /api/auth/*
│   │   ├── bookings.js                ← /api/bookings/*
│   │   └── cars.js                    ← /api/cars/*
│   ├── .env.example
│   ├── index.js                       ← Express app entry point
│   └── package.json
│
└── client/                            ← React 18 + Vite
    ├── src/
    │   ├── components/
    │   │   ├── CarCard.jsx             ← Car listing card + booking form
    │   │   ├── Footer.jsx              ← Site footer
    │   │   ├── Navbar.jsx              ← Responsive navbar (role-aware)
    │   │   ├── ProtectedRoute.jsx      ← Role-based route guard
    │   │   └── StatCard.jsx            ← Dashboard stat card
    │   ├── context/
    │   │   └── AuthContext.jsx         ← Global auth state + actions
    │   ├── hooks/
    │   │   └── useAuth.js              ← useAuth() hook
    │   ├── pages/
    │   │   ├── auth/
    │   │   │   ├── Login.jsx           ← Unified login page
    │   │   │   ├── RegisterAgency.jsx  ← Agency registration
    │   │   │   └── RegisterCustomer.jsx← Customer registration
    │   │   ├── agency/
    │   │   │   ├── AddCar.jsx          ← Add new car form
    │   │   │   ├── AgencyBookings.jsx  ← All bookings (filterable)
    │   │   │   ├── Dashboard.jsx       ← Stats + recent bookings
    │   │   │   └── ManageCars.jsx      ← List + inline edit cars
    │   │   ├── Cars.jsx                ← Public available cars listing
    │   │   ├── Home.jsx                ← Landing page
    │   │   └── NotFound.jsx            ← 404 page
    │   ├── utils/
    │   │   └── api.js                  ← Axios instance + JWT interceptor
    │   ├── App.jsx                     ← Route definitions
    │   ├── index.css                   ← Full design system
    │   └── main.jsx                    ← React root entry
    ├── index.html
    ├── package.json
    └── vite.config.js
```

---

## Setup & Run

### Prerequisites
- Node.js 18+
- MongoDB running locally (`mongod`) OR a MongoDB Atlas URI

---

### 1. Server Setup

```bash
cd server
cp .env.example .env
# Edit .env if needed (Mongo URI, JWT secret)
npm install
npm run dev
# → Server: http://localhost:5000
```

### 2. Client Setup

```bash
cd client
npm install
npm run dev
# → App: http://localhost:5173
```

---

## API Reference

| Method | Endpoint                      | Access        | Description              |
|--------|-------------------------------|---------------|--------------------------|
| POST   | /api/auth/register/customer   | Public        | Register customer        |
| POST   | /api/auth/register/agency     | Public        | Register agency          |
| POST   | /api/auth/login               | Public        | Login (auto role detect) |
| GET    | /api/auth/me                  | Authenticated | Get current user         |
| GET    | /api/cars                     | Public        | All available cars       |
| GET    | /api/cars/my                  | Agency only   | Agency's fleet           |
| POST   | /api/cars                     | Agency only   | Add new car              |
| PUT    | /api/cars/:id                 | Agency only   | Edit own car             |
| POST   | /api/bookings                 | Customer only | Book a car               |
| GET    | /api/bookings/agency          | Agency only   | View all bookings        |
| GET    | /api/bookings/stats           | Agency only   | Dashboard stats          |

---

## Features

| Feature                                      | ✓ |
|----------------------------------------------|---|
| Customer registration + login                | ✅ |
| Agency registration + login                  | ✅ |
| Unified login (auto role detection)          | ✅ |
| JWT authentication (7-day expiry)            | ✅ |
| Agency: Add car to fleet                     | ✅ |
| Agency: Inline edit car details              | ✅ |
| Agency: Dashboard with stats                 | ✅ |
| Agency: View all bookings + customer info    | ✅ |
| Agency: Filter bookings by car               | ✅ |
| Public car listing (no login required)       | ✅ |
| Customer: Date + days booking form           | ✅ |
| Customer: Live cost preview                  | ✅ |
| Redirect guest to login on Rent click        | ✅ |
| Block agency from booking cars               | ✅ |
| Role-based protected routes                  | ✅ |
| Password hashing with bcryptjs               | ✅ |
| Auto token attachment (Axios interceptor)    | ✅ |
| Toast notifications                          | ✅ |
| Responsive design                            | ✅ |

---

## Tech Stack

| Layer     | Technology                    |
|-----------|-------------------------------|
| Database  | MongoDB + Mongoose            |
| Backend   | Node.js + Express.js          |
| Auth      | JWT + bcryptjs                |
| Frontend  | React 18 + Vite               |
| Routing   | React Router DOM v6           |
| HTTP      | Axios (with interceptors)     |
| Toasts    | react-hot-toast               |
| Fonts     | Google Fonts (Syne + DM Sans) |
