// backend/src/main/java/com/placement/repository/EventRepository.java
package com.placement.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.placement.model.Event;

@Repository
public interface EventRepository extends JpaRepository<Event, Long> {
    
    List<Event> findByStatus(Event.EventStatus status);
    
    List<Event> findByEventType(Event.EventType eventType);
    
    @Query("SELECT e FROM Event e WHERE e.status = :status AND e.registrationDeadline >= CURRENT_TIMESTAMP")
    List<Event> findOpenEvents(@Param("status") Event.EventStatus status);
    
    @Query("SELECT e FROM Event e WHERE e.eventDate BETWEEN :startDate AND :endDate")
    List<Event> findEventsBetweenDates(@Param("startDate") java.time.LocalDateTime startDate, @Param("endDate") java.time.LocalDateTime endDate);
    
    @Query("SELECT e FROM Event e WHERE e.isFree = true")
    List<Event> findFreeEvents();
}
