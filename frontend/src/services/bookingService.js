import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api/bookings",
  headers: {
    "Content-Type": "application/json",
  },
});

export const getAllBookings = async () => {
  const response = await API.get("");
  return response.data;
};

export const getBookingsByUser = async (userId) => {
  const response = await API.get(`/user/${userId}`);
  return response.data;
};

export const createBooking = async (bookingData) => {
  const response = await API.post("", bookingData);
  return response.data;
};

export const approveBooking = async (id) => {
  const response = await API.put(`/${id}/approve`);
  return response.data;
};

export const rejectBooking = async (id, reason) => {
  const response = await API.put(`/${id}/reject?reason=${encodeURIComponent(reason)}`);
  return response.data;
};

export const cancelBooking = async (id) => {
  const response = await API.put(`/${id}/cancel`);
  return response.data;
};

export const updateBooking = async (id, bookingData) => {
  const response = await API.put(`/${id}`, bookingData);
  return response.data;
};