// backend/src/main/java/com/placement/controller/CampusDriveController.java
package com.placement.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.placement.model.CampusDrive;
import com.placement.service.impl.CampusDriveService;

@RestController
@RequestMapping("/api/campus-drives")
@CrossOrigin(origins = "*")
public class CampusDriveController {
    
    @Autowired
    private CampusDriveService campusDriveService;
    
    @GetMapping
    public ResponseEntity<List<CampusDrive>> getAllCampusDrives() {
        return ResponseEntity.ok(campusDriveService.getAllCampusDrives());
    }
    
    @GetMapping("/open")
    public ResponseEntity<List<CampusDrive>> getOpenDrives() {
        return ResponseEntity.ok(campusDriveService.getOpenDrives());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<CampusDrive> getCampusDriveById(@PathVariable Long id) {
        CampusDrive campusDrive = campusDriveService.getCampusDriveById(id);
        if (campusDrive != null) {
            return ResponseEntity.ok(campusDrive);
        }
        return ResponseEntity.notFound().build();
    }
    
    @PostMapping
    public ResponseEntity<CampusDrive> createCampusDrive(@RequestBody CampusDrive campusDrive, 
                                                      @RequestParam Long companyId) {
        return ResponseEntity.ok(campusDriveService.createCampusDrive(campusDrive, companyId));
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<CampusDrive> updateCampusDrive(@PathVariable Long id, @RequestBody CampusDrive campusDrive) {
        CampusDrive updatedCampusDrive = campusDriveService.updateCampusDrive(id, campusDrive);
        if (updatedCampusDrive != null) {
            return ResponseEntity.ok(updatedCampusDrive);
        }
        return ResponseEntity.notFound().build();
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCampusDrive(@PathVariable Long id) {
        campusDriveService.deleteCampusDrive(id);
        return ResponseEntity.noContent().build();
    }
    
    @PostMapping("/{id}/register")
    public ResponseEntity<CampusDrive> registerStudent(@PathVariable Long id) {
        CampusDrive campusDrive = campusDriveService.registerStudent(id);
        if (campusDrive != null) {
            return ResponseEntity.ok(campusDrive);
        }
        return ResponseEntity.badRequest().build();
    }
}
