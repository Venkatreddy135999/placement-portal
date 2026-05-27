// backend/src/main/java/com/placement/controller/AlumniController.java
package com.placement.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.placement.model.Alumni;
import com.placement.service.impl.AlumniService;

@RestController
@RequestMapping("/api/alumni")
@CrossOrigin(origins = "*")
public class AlumniController {
    
    @Autowired
    private AlumniService alumniService;
    
    @GetMapping
    public ResponseEntity<List<Alumni>> getAllAlumni() {
        return ResponseEntity.ok(alumniService.getAllAlumni());
    }
    
    @GetMapping("/mentors")
    public ResponseEntity<List<Alumni>> getVerifiedMentors() {
        return ResponseEntity.ok(alumniService.getVerifiedMentors());
    }
    
    @GetMapping("/referral")
    public ResponseEntity<List<Alumni>> getAvailableForReferral() {
        return ResponseEntity.ok(alumniService.getAvailableForReferral());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Alumni> getAlumniById(@PathVariable Long id) {
        Alumni alumni = alumniService.getAlumniById(id);
        if (alumni != null) {
            return ResponseEntity.ok(alumni);
        }
        return ResponseEntity.notFound().build();
    }
    
    @PostMapping
    public ResponseEntity<Alumni> createAlumni(@RequestBody Alumni alumni, 
                                             @RequestParam Long userId) {
        return ResponseEntity.ok(alumniService.createAlumni(alumni, userId));
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Alumni> updateAlumni(@PathVariable Long id, @RequestBody Alumni alumni) {
        Alumni updatedAlumni = alumniService.updateAlumni(id, alumni);
        if (updatedAlumni != null) {
            return ResponseEntity.ok(updatedAlumni);
        }
        return ResponseEntity.notFound().build();
    }
    
    @PostMapping("/{id}/verify")
    public ResponseEntity<Alumni> verifyAlumni(@PathVariable Long id) {
        Alumni alumni = alumniService.verifyAlumni(id);
        if (alumni != null) {
            return ResponseEntity.ok(alumni);
        }
        return ResponseEntity.notFound().build();
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAlumni(@PathVariable Long id) {
        alumniService.deleteAlumni(id);
        return ResponseEntity.noContent().build();
    }
    
    @GetMapping("/year/{year}")
    public ResponseEntity<List<Alumni>> getAlumniByGraduationYear(@PathVariable Integer year) {
        return ResponseEntity.ok(alumniService.getAlumniByGraduationYear(year));
    }
    
    @GetMapping("/company/{company}")
    public ResponseEntity<List<Alumni>> getAlumniByCompany(@PathVariable String company) {
        return ResponseEntity.ok(alumniService.getAlumniByCompany(company));
    }
}
