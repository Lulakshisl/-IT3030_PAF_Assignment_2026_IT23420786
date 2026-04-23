import { useState } from "react";
import { createBooking } from "../services/bookingService";

function BookingFormPage() {
  const [resourceId, setResourceId] = useState("");
  const [userId, setUserId] = useState("");
  const [bookingDate, setBookingDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [expectedAttendees, setExpectedAttendees] = useState("");
  const [purpose, setPurpose] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const bookingData = {
      resourceId: Number(resourceId),
      userId: Number(userId),
      bookingDate,
      startTime,
      endTime,
      expectedAttendees: Number(expectedAttendees),
      purpose,
    };

    try {
      await createBooking(bookingData);
      alert("Booking created successfully");

      setResourceId("");
      setUserId("");
      setBookingDate("");
      setStartTime("");
      setEndTime("");
      setExpectedAttendees("");
      setPurpose("");
    } catch (error) {
      console.error(error);
      alert("Error creating booking");
    }
  };

  return (
    <div className="page-card">
      <h2>Create Booking</h2>
      <p>Submit a new booking request for campus resources.</p>

      <form onSubmit={handleSubmit} className="booking-form">
        <div className="form-row">
          <div className="form-group">
            <label>Resource ID</label>
            <input
              type="number"
              placeholder="Enter resource ID"
              value={resourceId}
              onChange={(e) => setResourceId(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>User ID</label>
            <input
              type="number"
              placeholder="Enter user ID"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Booking Date</label>
            <input
              type="date"
              value={bookingDate}
              onChange={(e) => setBookingDate(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Expected Attendees</label>
            <input
              type="number"
              placeholder="Enter number of attendees"
              value={expectedAttendees}
              onChange={(e) => setExpectedAttendees(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Start Time</label>
            <input
              type="time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>End Time</label>
            <input
              type="time"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label>Purpose</label>
          <input
            type="text"
            placeholder="Enter booking purpose"
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="primary-btn">
          Create Booking
        </button>
      </form>
    </div>
  );
}

export default BookingFormPage;