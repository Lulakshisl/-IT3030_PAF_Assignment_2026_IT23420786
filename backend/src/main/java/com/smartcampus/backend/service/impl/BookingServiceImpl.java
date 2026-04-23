package com.smartcampus.backend.service.impl;

import com.smartcampus.backend.entity.Booking;
import com.smartcampus.backend.repository.BookingRepository;
import com.smartcampus.backend.service.BookingService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BookingServiceImpl implements BookingService {

    private final BookingRepository bookingRepository;

    public BookingServiceImpl(BookingRepository bookingRepository) {
        this.bookingRepository = bookingRepository;
    }

    @Override
    public Booking createBooking(Booking booking) {

        boolean hasConflict = isTimeConflict(booking);

        if (hasConflict) {
            throw new RuntimeException("Time slot already booked for this resource");
        }

        booking.setStatus("PENDING");
        booking.setRejectionReason(null);

        return bookingRepository.save(booking);
    }

    private boolean isTimeConflict(Booking newBooking) {
        List<Booking> existingBookings =
                bookingRepository.findByResourceIdAndBookingDate(
                        newBooking.getResourceId(),
                        newBooking.getBookingDate()
                );

        for (Booking existing : existingBookings) {

            boolean overlaps =
                    newBooking.getStartTime().isBefore(existing.getEndTime()) &&
                    newBooking.getEndTime().isAfter(existing.getStartTime());

            if (overlaps) {
                return true;
            }
        }

        return false;
    }

    @Override
    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    @Override
    public List<Booking> getBookingsByUserId(Long userId) {
        return bookingRepository.findByUserId(userId);
    }

    @Override
    public Booking updateBookingStatus(Long id, String status) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        booking.setStatus(status);

        if ("REJECTED".equalsIgnoreCase(status)) {
            booking.setRejectionReason("Rejected by admin");
        } else if ("CANCELLED".equalsIgnoreCase(status)) {
            booking.setRejectionReason("Not available");
        } else {
            booking.setRejectionReason(null);
        }

        return bookingRepository.save(booking);
    }
}