import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import BookingFormPage from "./pages/BookingFormPage";
import MyBookingsPage from "./pages/MyBookingsPage";
import AdminBookingsPage from "./pages/AdminBookingsPage";

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <div className="hero">
          <h1>Smart Campus Booking System</h1>
          <p>Production-inspired booking management interface for campus resources</p>
        </div>

        <nav className="navbar">
          <Link className="nav-link" to="/">Create Booking</Link>
          <Link className="nav-link" to="/my-bookings">My Bookings</Link>
          <Link className="nav-link" to="/admin-bookings">Admin Bookings</Link>
        </nav>

        <Routes>
          <Route path="/" element={<BookingFormPage />} />
          <Route path="/my-bookings" element={<MyBookingsPage />} />
          <Route path="/admin-bookings" element={<AdminBookingsPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;