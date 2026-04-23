import { useEffect, useState } from "react";
import { getAllBookings, updateBookingStatus } from "../services/bookingService";

function AdminBookingsPage() {
  const [bookings, setBookings] = useState([]);

  const loadBookings = async () => {
    try {
      const data = await getAllBookings();
      setBookings(data);
    } catch (error) {
      console.error(error);
      alert("Error loading bookings");
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const handleStatusUpdate = async (id, status) => {
    try {
      await updateBookingStatus(id, status);
      await loadBookings();
    } catch (error) {
      console.error(error);
      alert("Error updating booking status");
    }
  };

  return (
    <div className="page-card">
      <h2>Admin Booking Management</h2>
      <p>Monitor all bookings and manage approval workflow.</p>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>User ID</th>
              <th>Resource ID</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
              <th>Purpose</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr key={booking.id}>
                <td>{booking.id}</td>
                <td>{booking.userId}</td>
                <td>{booking.resourceId}</td>
                <td>{booking.bookingDate}</td>
                <td>
                  {booking.startTime} - {booking.endTime}
                </td>
                <td>
                  <span className={`status-badge ${booking.status?.toLowerCase()}`}>
                    {booking.status}
                  </span>
                </td>
                <td>{booking.purpose}</td>
                <td className="action-buttons">
                  <button
                    className="approve-btn"
                    onClick={() => handleStatusUpdate(booking.id, "APPROVED")}
                  >
                    Approve
                  </button>
                  <button
                    className="reject-btn"
                    onClick={() => handleStatusUpdate(booking.id, "REJECTED")}
                  >
                    Reject
                  </button>
                  <button
                    className="cancel-btn"
                    onClick={() => handleStatusUpdate(booking.id, "CANCELLED")}
                  >
                    Cancel
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminBookingsPage;