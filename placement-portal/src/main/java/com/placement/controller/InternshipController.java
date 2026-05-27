// backend/src/main/java/com/placement/controller/InternshipController.java
package com.placement.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.placement.model.Internship;
import com.placement.service.impl.InternshipService;

@RestController
@RequestMapping("/api/internships")
@CrossOrigin(origins = "*")
public class InternshipController {
    
    @Autowired
    private InternshipService internshipService;
    
    @GetMapping
    public ResponseEntity<List<Internship>> getAllInternships() {
        return ResponseEntity.ok(internshipService.getAllInternships());
    }
    
    @GetMapping("/open")
    public ResponseEntity<List<Internship>> getOpenInternships() {
        return ResponseEntity.ok(internshipService.getOpenInternships());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Internship> getInternshipById(@PathVariable Long id) {
        Internship internship = internshipService.getInternshipById(id);
        if (internship != null) {
            return ResponseEntity.ok(internship);
        }
        return ResponseEntity.notFound().build();
    }
    
    @PostMapping
    public ResponseEntity<Internship> createInternship(@RequestBody Internship internship, 
                                                     @RequestParam Long companyId, 
                                                     @RequestParam Long recruiterId) {
        return ResponseEntity.ok(internshipService.createInternship(internship, companyId, recruiterId));
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Internship> updateInternship(@PathVariable Long id, @RequestBody Internship internship) {
        Internship updatedInternship = internshipService.updateInternship(id, internship);
        if (updatedInternship != null) {
            return ResponseEntity.ok(updatedInternship);
        }
        return ResponseEntity.notFound().build();
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteInternship(@PathVariable Long id) {
        internshipService.deleteInternship(id);
        return ResponseEntity.noContent().build();
    }
    
    @GetMapping("/company/{companyId}")
    public ResponseEntity<List<Internship>> getInternshipsByCompany(@PathVariable Long companyId) {
        return ResponseEntity.ok(internshipService.getInternshipsByCompany(companyId));
    }
}
