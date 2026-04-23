package com.smartcampus.backend.service.impl;

import com.smartcampus.backend.dto.CreateBookingRequest;
import com.smartcampus.backend.entity.Booking;
import com.smartcampus.backend.entity.BookingStatus;
import com.smartcampus.backend.exception.BookingException;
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
    public Booking createBooking(CreateBookingRequest request) {

        if (!request.getEndTime().isAfter(request.getStartTime())) {
            throw new BookingException("End time must be after start time");
        }

        boolean conflictExists = bookingRepository
                .existsByResourceIdAndBookingDateAndStartTimeLessThanAndEndTimeGreaterThanAndStatusIn(
                        request.getResourceId(),
                        request.getBookingDate(),
                        request.getEndTime(),
                        request.getStartTime(),
                        List.of(BookingStatus.PENDING, BookingStatus.APPROVED)
                );

        if (conflictExists) {
            throw new BookingException("Booking conflict detected for the selected time");
        }

        Booking booking = new Booking();
        booking.setResourceId(request.getResourceId());
        booking.setUserId(request.getUserId());
        booking.setBookingDate(request.getBookingDate());
        booking.setStartTime(request.getStartTime());
        booking.setEndTime(request.getEndTime());
        booking.setPurpose(request.getPurpose());
        booking.setExpectedAttendees(request.getExpectedAttendees());
        booking.setStatus(BookingStatus.PENDING);

        return bookingRepository.save(booking);
    }

    @Override
    public List<Booking> getBookingsByUser(Long userId) {
        return bookingRepository.findByUserId(userId);
    }

    @Override
    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    @Override
    public Booking approveBooking(Long id) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new BookingException("Booking not found"));

        boolean conflictExists = bookingRepository
                .existsByResourceIdAndBookingDateAndStartTimeLessThanAndEndTimeGreaterThanAndStatusIn(
                        booking.getResourceId(),
                        booking.getBookingDate(),
                        booking.getEndTime(),
                        booking.getStartTime(),
                        List.of(BookingStatus.APPROVED)
                );

        if (conflictExists && booking.getStatus() != BookingStatus.APPROVED) {
            throw new BookingException("Cannot approve booking because of time conflict");
        }

        booking.setStatus(BookingStatus.APPROVED);
        booking.setRejectionReason(null);

        return bookingRepository.save(booking);
    }

    @Override
    public Booking rejectBooking(Long id, String reason) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new BookingException("Booking not found"));

        booking.setStatus(BookingStatus.REJECTED);
        booking.setRejectionReason(reason);

        return bookingRepository.save(booking);
    }

    @Override
public Booking cancelBooking(Long id) {
    Booking booking = bookingRepository.findById(id)
            .orElseThrow(() -> new BookingException("Booking not found"));

    booking.setStatus(BookingStatus.CANCELLED);
    booking.setRejectionReason(null);

    return bookingRepository.save(booking);
   }

   @Override
public Booking updateBooking(Long id, CreateBookingRequest request) {
    Booking booking = bookingRepository.findById(id)
            .orElseThrow(() -> new BookingException("Booking not found"));

    if (!request.getEndTime().isAfter(request.getStartTime())) {
        throw new BookingException("End time must be after start time");
    }

    boolean conflictExists = bookingRepository
            .existsByResourceIdAndBookingDateAndStartTimeLessThanAndEndTimeGreaterThanAndStatusIn(
                    request.getResourceId(),
                    request.getBookingDate(),
                    request.getEndTime(),
                    request.getStartTime(),
                    List.of(BookingStatus.PENDING, BookingStatus.APPROVED)
            );

    if (conflictExists &&
            (!booking.getResourceId().equals(request.getResourceId())
                    || !booking.getBookingDate().equals(request.getBookingDate())
                    || !booking.getStartTime().equals(request.getStartTime())
                    || !booking.getEndTime().equals(request.getEndTime()))) {
        throw new BookingException("Updated booking conflicts with an existing booking");
    }

    booking.setResourceId(request.getResourceId());
    booking.setUserId(request.getUserId());
    booking.setBookingDate(request.getBookingDate());
    booking.setStartTime(request.getStartTime());
    booking.setEndTime(request.getEndTime());
    booking.setPurpose(request.getPurpose());
    booking.setExpectedAttendees(request.getExpectedAttendees());

    return bookingRepository.save(booking);
}
}