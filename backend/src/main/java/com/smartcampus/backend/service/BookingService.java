package com.smartcampus.backend.service;

import com.smartcampus.backend.entity.Booking;

import java.util.List;

public interface BookingService {

    Booking createBooking(Booking booking);

    List<Booking> getAllBookings();

    List<Booking> getBookingsByUserId(Long userId);

    Booking updateBookingStatus(Long id, String status);
}