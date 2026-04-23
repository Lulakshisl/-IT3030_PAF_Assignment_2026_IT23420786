import { useState } from "react";
import { getBookingsByUserId } from "../services/bookingService";

function MyBookingsPage() {
  const [userId, setUserId] = useState("");
  const [bookings, setBookings] = useState([]);

  const handleSearch = async () => {
    if (!userId) {
      alert("Please enter a user ID");
      return;
    }

    try {
      const data = await getBookingsByUserId(userId);
      setBookings(data);
    } catch (error) {
      console.error(error);
      alert("Error fetching bookings");
    }
  };

  return (
    <div className="page-card">
      <h2>My Bookings</h2>
      <p>Search and review bookings submitted by a specific user.</p>

      <div className="search-row">
        <div className="form-group search-input-group">
          <label>User ID</label>
          <input
            type="number"
            placeholder="Enter user ID"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
          />
        </div>
        <button className="primary-btn search-btn" onClick={handleSearch}>
          Search
        </button>
      </div>

      {bookings.length > 0 && (
        <div className="table-wrapper">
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
                  <td>
                    {booking.startTime} - {booking.endTime}
                  </td>
                  <td>{booking.purpose}</td>
                  <td>{booking.expectedAttendees}</td>
                  <td>
                    <span className={`status-badge ${booking.status?.toLowerCase()}`}>
                      {booking.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {bookings.length === 0 && userId && (
        <p className="empty-text">No bookings found for this user.</p>
      )}
    </div>
  );
}

export default MyBookingsPage;