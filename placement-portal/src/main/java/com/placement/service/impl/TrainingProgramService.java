// backend/src/main/java/com/placement/service/impl/TrainingProgramService.java
package com.placement.service.impl;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.placement.model.TrainingProgram;
import com.placement.repository.TrainingProgramRepository;

@Service
public class TrainingProgramService {
    
    @Autowired
    private TrainingProgramRepository trainingProgramRepository;
    
    public List<TrainingProgram> getAllTrainingPrograms() {
        return trainingProgramRepository.findAll();
    }
    
    public List<TrainingProgram> getAvailableTrainings() {
        return trainingProgramRepository.findAvailableTrainings(TrainingProgram.TrainingStatus.PUBLISHED);
    }
    
    public List<TrainingProgram> getFreeTrainings() {
        return trainingProgramRepository.findFreeTrainings();
    }
    
    public TrainingProgram getTrainingProgramById(Long id) {
        return trainingProgramRepository.findById(id).orElse(null);
    }
    
    public TrainingProgram createTrainingProgram(TrainingProgram trainingProgram) {
        trainingProgram.setStatus(TrainingProgram.TrainingStatus.PUBLISHED);
        trainingProgram.setCurrentEnrollments(0);
        return trainingProgramRepository.save(trainingProgram);
    }
    
    public TrainingProgram updateTrainingProgram(Long id, TrainingProgram trainingProgramDetails) {
        TrainingProgram trainingProgram = trainingProgramRepository.findById(id).orElse(null);
        if (trainingProgram != null) {
            trainingProgram.setTitle(trainingProgramDetails.getTitle());
            trainingProgram.setDescription(trainingProgramDetails.getDescription());
            trainingProgram.setProviderName(trainingProgramDetails.getProviderName());
            trainingProgram.setSkillsCovered(trainingProgramDetails.getSkillsCovered());
            trainingProgram.setTrainingType(trainingProgramDetails.getTrainingType());
            trainingProgram.setDifficultyLevel(trainingProgramDetails.getDifficultyLevel());
            trainingProgram.setDurationHours(trainingProgramDetails.getDurationHours());
            trainingProgram.setStartDate(trainingProgramDetails.getStartDate());
            trainingProgram.setEndDate(trainingProgramDetails.getEndDate());
            trainingProgram.setEnrollmentDeadline(trainingProgramDetails.getEnrollmentDeadline());
            trainingProgram.setCapacity(trainingProgramDetails.getCapacity());
            trainingProgram.setIsFree(trainingProgramDetails.getIsFree());
            trainingProgram.setPrice(trainingProgramDetails.getPrice());
            trainingProgram.setCourseUrl(trainingProgramDetails.getCourseUrl());
            trainingProgram.setThumbnailUrl(trainingProgramDetails.getThumbnailUrl());
            trainingProgram.setStatus(trainingProgramDetails.getStatus());
            return trainingProgramRepository.save(trainingProgram);
        }
        return null;
    }
    
    public void deleteTrainingProgram(Long id) {
        trainingProgramRepository.deleteById(id);
    }
    
    public TrainingProgram enrollStudent(Long id) {
        TrainingProgram trainingProgram = trainingProgramRepository.findById(id).orElse(null);
        if (trainingProgram != null && trainingProgram.getCurrentEnrollments() < trainingProgram.getCapacity()) {
            trainingProgram.setCurrentEnrollments(trainingProgram.getCurrentEnrollments() + 1);
            return trainingProgramRepository.save(trainingProgram);
        }
        return null;
    }
}
