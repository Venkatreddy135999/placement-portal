// backend/src/main/java/com/placement/repository/AlumniRepository.java
package com.placement.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.placement.model.Alumni;

@Repository
public interface AlumniRepository extends JpaRepository<Alumni, Long> {
    
    List<Alumni> findByGraduationYear(Integer graduationYear);
    
    List<Alumni> findByCurrentCompany(String currentCompany);
    
    List<Alumni> findByIndustry(String industry);
    
    List<Alumni> findByIsMentor(Boolean isMentor);
    
    List<Alumni> findByIsAvailableForReferral(Boolean isAvailableForReferral);
    
    List<Alumni> findByIsVerified(Boolean isVerified);
    
    @Query("SELECT a FROM Alumni a WHERE a.isMentor = true AND a.isVerified = true")
    List<Alumni> findVerifiedMentors();
    
    @Query("SELECT a FROM Alumni a WHERE a.isAvailableForReferral = true AND a.isVerified = true")
    List<Alumni> findAvailableForReferral();
}
