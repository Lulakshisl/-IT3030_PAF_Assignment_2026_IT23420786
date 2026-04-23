package com.smartcampus.backend.service;

import com.smartcampus.backend.dto.CreateBookingRequest;
import com.smartcampus.backend.entity.Booking;

import java.util.List;

public interface BookingService {

    Booking createBooking(CreateBookingRequest request);

    List<Booking> getBookingsByUser(Long userId);

    List<Booking> getAllBookings();

    Booking approveBooking(Long id);

    Booking rejectBooking(Long id, String reason);

    Booking cancelBooking(Long id);

    Booking updateBooking(Long id, CreateBookingRequest request);
}