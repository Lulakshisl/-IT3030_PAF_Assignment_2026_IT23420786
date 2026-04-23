import { useState } from "react";
import { createBooking } from "../services/bookingService";

function BookingFormPage() {
  const [formData, setFormData] = useState({
    resourceId: "",
    userId: "",
    bookingDate: "",
    startTime: "",
    endTime: "",
    purpose: "",
    expectedAttendees: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      const payload = {
        ...formData,
        resourceId: Number(formData.resourceId),
        userId: Number(formData.userId),
        expectedAttendees: Number(formData.expectedAttendees),
      };

      const response = await createBooking(payload);
      setMessage(`Booking created successfully. Booking ID: ${response.id}`);

      setFormData({
        resourceId: "",
        userId: "",
        bookingDate: "",
        startTime: "",
        endTime: "",
        purpose: "",
        expectedAttendees: "",
      });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create booking");
    }
  };

  return (
    <div className="page-card">
      <h2 className="section-title">Create Booking</h2>
      <p className="section-subtitle">Submit a new booking request for campus resources.</p>

      {message && <div className="message success">{message}</div>}
      {error && <div className="message error">{error}</div>}

      <form onSubmit={handleSubmit} className="form-grid">
        <div className="form-group">
          <label>Resource ID</label>
          <input
            type="number"
            name="resourceId"
            placeholder="Enter resource ID"
            value={formData.resourceId}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>User ID</label>
          <input
            type="number"
            name="userId"
            placeholder="Enter user ID"
            value={formData.userId}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Booking Date</label>
          <input
            type="date"
            name="bookingDate"
            value={formData.bookingDate}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Expected Attendees</label>
          <input
            type="number"
            name="expectedAttendees"
            placeholder="Enter number of attendees"
            value={formData.expectedAttendees}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Start Time</label>
          <input
            type="time"
            name="startTime"
            value={formData.startTime}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>End Time</label>
          <input
            type="time"
            name="endTime"
            value={formData.endTime}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group full">
          <label>Purpose</label>
          <input
            type="text"
            name="purpose"
            placeholder="Enter booking purpose"
            value={formData.purpose}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group full">
          <button type="submit" className="btn-primary">
            Create Booking
          </button>
        </div>
      </form>
    </div>
  );
}

export default BookingFormPage;