package com.smartcampus.backend.repository;

import com.smartcampus.backend.entity.Booking;
import com.smartcampus.backend.entity.BookingStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    List<Booking> findByUserId(Long userId);

    List<Booking> findByStatus(BookingStatus status);

    List<Booking> findByResourceIdAndBookingDateAndStatusIn(
            Long resourceId,
            LocalDate bookingDate,
            List<BookingStatus> statuses
    );

    boolean existsByResourceIdAndBookingDateAndStartTimeLessThanAndEndTimeGreaterThanAndStatusIn(
            Long resourceId,
            LocalDate bookingDate,
            LocalTime endTime,
            LocalTime startTime,
            List<BookingStatus> statuses
    );
}