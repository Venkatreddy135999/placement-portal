// backend/src/main/java/com/placement/controller/TrainingProgramController.java
package com.placement.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.placement.model.TrainingProgram;
import com.placement.service.impl.TrainingProgramService;

@RestController
@RequestMapping("/api/training-programs")
@CrossOrigin(origins = "*")
public class TrainingProgramController {
    
    @Autowired
    private TrainingProgramService trainingProgramService;
    
    @GetMapping
    public ResponseEntity<List<TrainingProgram>> getAllTrainingPrograms() {
        return ResponseEntity.ok(trainingProgramService.getAllTrainingPrograms());
    }
    
    @GetMapping("/available")
    public ResponseEntity<List<TrainingProgram>> getAvailableTrainings() {
        return ResponseEntity.ok(trainingProgramService.getAvailableTrainings());
    }
    
    @GetMapping("/free")
    public ResponseEntity<List<TrainingProgram>> getFreeTrainings() {
        return ResponseEntity.ok(trainingProgramService.getFreeTrainings());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<TrainingProgram> getTrainingProgramById(@PathVariable Long id) {
        TrainingProgram trainingProgram = trainingProgramService.getTrainingProgramById(id);
        if (trainingProgram != null) {
            return ResponseEntity.ok(trainingProgram);
        }
        return ResponseEntity.notFound().build();
    }
    
    @PostMapping
    public ResponseEntity<TrainingProgram> createTrainingProgram(@RequestBody TrainingProgram trainingProgram) {
        return ResponseEntity.ok(trainingProgramService.createTrainingProgram(trainingProgram));
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<TrainingProgram> updateTrainingProgram(@PathVariable Long id, @RequestBody TrainingProgram trainingProgram) {
        TrainingProgram updatedTrainingProgram = trainingProgramService.updateTrainingProgram(id, trainingProgram);
        if (updatedTrainingProgram != null) {
            return ResponseEntity.ok(updatedTrainingProgram);
        }
        return ResponseEntity.notFound().build();
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTrainingProgram(@PathVariable Long id) {
        trainingProgramService.deleteTrainingProgram(id);
        return ResponseEntity.noContent().build();
    }
    
    @PostMapping("/{id}/enroll")
    public ResponseEntity<TrainingProgram> enrollStudent(@PathVariable Long id) {
        TrainingProgram trainingProgram = trainingProgramService.enrollStudent(id);
        if (trainingProgram != null) {
            return ResponseEntity.ok(trainingProgram);
        }
        return ResponseEntity.badRequest().build();
    }
}
