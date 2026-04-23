import { useState } from "react";
import { getBookingsByUser } from "../services/bookingService";

function getStatusClass(status) {
  switch (status) {
    case "APPROVED":
      return "status-badge status-approved";
    case "REJECTED":
      return "status-badge status-rejected";
    case "CANCELLED":
      return "status-badge status-cancelled";
    default:
      return "status-badge status-pending";
  }
}

function MyBookingsPage() {
  const [userId, setUserId] = useState("");
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    setError("");
    setBookings([]);

    if (!userId) {
      setError("Please enter a User ID");
      return;
    }

    try {
      const data = await getBookingsByUser(userId);
      setBookings(data);

      if (data.length === 0) {
        setError("No bookings found for this user");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load bookings");
      console.error(err);
    }
  };

  return (
    <div className="page-card">
      <h2 className="section-title">My Bookings</h2>
      <p className="section-subtitle">Search and review bookings submitted by a specific user.</p>

      <div className="toolbar">
        <div className="form-group">
          <label>User ID</label>
          <input
            type="number"
            placeholder="Enter user ID"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
          />
        </div>
        <button className="btn-primary" onClick={handleSearch}>
          Search
        </button>
      </div>

      {error && <div className="message error">{error}</div>}

      {bookings.length > 0 && (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Resource ID</th>
                <th>Date</th>
                <th>Time</th>
                <th>Purpose</th>
                <th>Attendees</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.id}>
                  <td>{booking.id}</td>
                  <td>{booking.resourceId}</td>
                  <td>{booking.bookingDate}</td>
                  <td>{booking.startTime} - {booking.endTime}</td>
                  <td>{booking.purpose}</td>
                  <td>{booking.expectedAttendees}</td>
                  <td>
                    <span className={getStatusClass(booking.status)}>
                      {booking.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default MyBookingsPage;