import { useEffect, useState } from "react";
import {
  getAllBookings,
  approveBooking,
  rejectBooking,
  cancelBooking,
} from "../services/bookingService";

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

function AdminBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadBookings = async () => {
    try {
      const data = await getAllBookings();
      setBookings(data);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load bookings");
      console.error(err);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const handleApprove = async (id) => {
    try {
      await approveBooking(id);
      setMessage(`Booking ${id} approved successfully`);
      setError("");
      loadBookings();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to approve booking");
      setMessage("");
    }
  };

  const handleReject = async (id) => {
    const reason = prompt("Enter rejection reason:");
    if (!reason) return;

    try {
      await rejectBooking(id, reason);
      setMessage(`Booking ${id} rejected successfully`);
      setError("");
      loadBookings();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to reject booking");
      setMessage("");
    }
  };

  const handleCancel = async (id) => {
    try {
      await cancelBooking(id);
      setMessage(`Booking ${id} cancelled successfully`);
      setError("");
      loadBookings();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to cancel booking");
      setMessage("");
    }
  };

  return (
    <div className="page-card">
      <h2 className="section-title">Admin Booking Management</h2>
      <p className="section-subtitle">Monitor all bookings and manage approval workflow.</p>

      {message && <div className="message success">{message}</div>}
      {error && <div className="message error">{error}</div>}

      <div className="table-wrap">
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
            {bookings.length > 0 ? (
              bookings.map((booking) => (
                <tr key={booking.id}>
                  <td>{booking.id}</td>
                  <td>{booking.userId}</td>
                  <td>{booking.resourceId}</td>
                  <td>{booking.bookingDate}</td>
                  <td>{booking.startTime} - {booking.endTime}</td>
                  <td>
                    <span className={getStatusClass(booking.status)}>
                      {booking.status}
                    </span>
                  </td>
                  <td>{booking.purpose}</td>
                  <td>
                    <div className="btn-row">
                      <button
                        className="btn-success"
                        onClick={() => handleApprove(booking.id)}
                      >
                        Approve
                      </button>
                      <button
                        className="btn-danger"
                        onClick={() => handleReject(booking.id)}
                      >
                        Reject
                      </button>
                      <button
                        className="btn-warning"
                        onClick={() => handleCancel(booking.id)}
                      >
                        Cancel
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="empty-state">
                  No bookings available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminBookingsPage;