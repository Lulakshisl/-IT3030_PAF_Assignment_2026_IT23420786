import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import BookingFormPage from "./pages/BookingFormPage";
import MyBookingsPage from "./pages/MyBookingsPage";
import AdminBookingsPage from "./pages/AdminBookingsPage";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="app-container">
        <header className="hero-section">
          <h1>Smart Campus Booking System</h1>
          <p>Production-inspired booking management interface for campus resources</p>

          <nav className="nav-buttons">
            <NavLink to="/" className="nav-btn">
              Create Booking
            </NavLink>
            <NavLink to="/my-bookings" className="nav-btn">
              My Bookings
            </NavLink>
            <NavLink to="/admin-bookings" className="nav-btn">
              Admin Bookings
            </NavLink>
          </nav>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<BookingFormPage />} />
            <Route path="/my-bookings" element={<MyBookingsPage />} />
            <Route path="/admin-bookings" element={<AdminBookingsPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;