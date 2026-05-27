// backend/src/main/java/com/placement/service/impl/EventService.java
package com.placement.service.impl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.placement.model.Event;
import com.placement.model.User;
import com.placement.repository.EventRepository;
import com.placement.repository.UserRepository;

@Service
public class EventService {
    
    @Autowired
    private EventRepository eventRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    public List<Event> getAllEvents() {
        return eventRepository.findAll();
    }
    
    public List<Event> getOpenEvents() {
        return eventRepository.findOpenEvents(Event.EventStatus.UPCOMING);
    }
    
    public List<Event> getFreeEvents() {
        return eventRepository.findFreeEvents();
    }
    
    public Event getEventById(Long id) {
        return eventRepository.findById(id).orElse(null);
    }
    
    public Event createEvent(Event event, Long userId) {
        User user = userRepository.findById(userId).orElse(null);
        event.setOrganizerName(user != null ? user.getUsername() : "Admin");
        event.setStatus(Event.EventStatus.UPCOMING);
        event.setCurrentParticipants(0);
        return eventRepository.save(event);
    }
    
    public Event updateEvent(Long id, Event eventDetails) {
        Event event = eventRepository.findById(id).orElse(null);
        if (event != null) {
            event.setTitle(eventDetails.getTitle());
            event.setDescription(eventDetails.getDescription());
            event.setEventType(eventDetails.getEventType());
            event.setEventDate(eventDetails.getEventDate());
            event.setEndDate(eventDetails.getEndDate());
            event.setRegistrationDeadline(eventDetails.getRegistrationDeadline());
            event.setVenue(eventDetails.getVenue());
            event.setIsOnline(eventDetails.getIsOnline());
            event.setMeetingLink(eventDetails.getMeetingLink());
            event.setOrganizerName(eventDetails.getOrganizerName());
            event.setOrganizerEmail(eventDetails.getOrganizerEmail());
            event.setOrganizerPhone(eventDetails.getOrganizerPhone());
            event.setTargetAudience(eventDetails.getTargetAudience());
            event.setMaxParticipants(eventDetails.getMaxParticipants());
            event.setIsFree(eventDetails.getIsFree());
            event.setRegistrationFee(eventDetails.getRegistrationFee());
            event.setBannerUrl(eventDetails.getBannerUrl());
            event.setAgenda(eventDetails.getAgenda());
            event.setSpeakers(eventDetails.getSpeakers());
            event.setStatus(eventDetails.getStatus());
            return eventRepository.save(event);
        }
        return null;
    }
    
    public void deleteEvent(Long id) {
        eventRepository.deleteById(id);
    }
    
    public Event registerParticipant(Long id) {
        Event event = eventRepository.findById(id).orElse(null);
        if (event != null && (event.getMaxParticipants() == null || event.getCurrentParticipants() < event.getMaxParticipants())) {
            event.setCurrentParticipants(event.getCurrentParticipants() + 1);
            return eventRepository.save(event);
        }
        return null;
    }
}
