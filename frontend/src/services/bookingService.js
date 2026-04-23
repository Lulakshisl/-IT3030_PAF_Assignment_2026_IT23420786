const API_BASE_URL = "http://localhost:8081/api/bookings";

export const createBooking = async (bookingData) => {
  const response = await fetch(API_BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(bookingData),
  });

  if (!response.ok) {
    throw new Error("Failed to create booking");
  }

  return response.json();
};

export const getAllBookings = async () => {
  const response = await fetch(API_BASE_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch bookings");
  }

  return response.json();
};

export const getBookingsByUserId = async (userId) => {
  const response = await fetch(`${API_BASE_URL}/user/${userId}`);

  if (!response.ok) {
    throw new Error("Failed to fetch user bookings");
  }

  return response.json();
};

export const updateBookingStatus = async (id, status) => {
  const response = await fetch(`${API_BASE_URL}/${id}/status?status=${status}`, {
    method: "PUT",
  });

  if (!response.ok) {
    throw new Error("Failed to update booking status");
  }

  return response.json();
};