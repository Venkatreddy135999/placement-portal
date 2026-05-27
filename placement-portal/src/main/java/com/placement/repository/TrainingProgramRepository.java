// backend/src/main/java/com/placement/repository/TrainingProgramRepository.java
package com.placement.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.placement.model.TrainingProgram;

@Repository
public interface TrainingProgramRepository extends JpaRepository<TrainingProgram, Long> {
    
    List<TrainingProgram> findByStatus(TrainingProgram.TrainingStatus status);
    
    List<TrainingProgram> findByTrainingType(TrainingProgram.TrainingType trainingType);
    
    List<TrainingProgram> findByDifficultyLevel(TrainingProgram.DifficultyLevel difficultyLevel);
    
    @Query("SELECT t FROM TrainingProgram t WHERE t.status = :status AND t.enrollmentDeadline >= CURRENT_TIMESTAMP")
    List<TrainingProgram> findAvailableTrainings(@Param("status") TrainingProgram.TrainingStatus status);
    
    @Query("SELECT t FROM TrainingProgram t WHERE t.isFree = true")
    List<TrainingProgram> findFreeTrainings();
}
