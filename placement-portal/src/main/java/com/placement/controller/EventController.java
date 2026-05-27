// backend/src/main/java/com/placement/controller/EventController.java
package com.placement.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.placement.model.Event;
import com.placement.service.impl.EventService;

@RestController
@RequestMapping("/api/events")
@CrossOrigin(origins = "*")
public class EventController {
    
    @Autowired
    private EventService eventService;
    
    @GetMapping
    public ResponseEntity<List<Event>> getAllEvents() {
        return ResponseEntity.ok(eventService.getAllEvents());
    }
    
    @GetMapping("/open")
    public ResponseEntity<List<Event>> getOpenEvents() {
        return ResponseEntity.ok(eventService.getOpenEvents());
    }
    
    @GetMapping("/free")
    public ResponseEntity<List<Event>> getFreeEvents() {
        return ResponseEntity.ok(eventService.getFreeEvents());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Event> getEventById(@PathVariable Long id) {
        Event event = eventService.getEventById(id);
        if (event != null) {
            return ResponseEntity.ok(event);
        }
        return ResponseEntity.notFound().build();
    }
    
    @PostMapping
    public ResponseEntity<Event> createEvent(@RequestBody Event event, 
                                          @RequestParam(required = false) Long userId) {
        return ResponseEntity.ok(eventService.createEvent(event, userId));
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Event> updateEvent(@PathVariable Long id, @RequestBody Event event) {
        Event updatedEvent = eventService.updateEvent(id, event);
        if (updatedEvent != null) {
            return ResponseEntity.ok(updatedEvent);
        }
        return ResponseEntity.notFound().build();
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEvent(@PathVariable Long id) {
        eventService.deleteEvent(id);
        return ResponseEntity.noContent().build();
    }
    
    @PostMapping("/{id}/register")
    public ResponseEntity<Event> registerParticipant(@PathVariable Long id) {
        Event event = eventService.registerParticipant(id);
        if (event != null) {
            return ResponseEntity.ok(event);
        }
        return ResponseEntity.badRequest().build();
    }
}
