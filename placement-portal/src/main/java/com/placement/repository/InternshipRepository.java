// backend/src/main/java/com/placement/repository/InternshipRepository.java
package com.placement.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.placement.model.Internship;

@Repository
public interface InternshipRepository extends JpaRepository<Internship, Long> {
    
    List<Internship> findByStatus(Internship.InternshipStatus status);
    
    List<Internship> findByCompanyId(Long companyId);
    
    List<Internship> findByRecruiterId(Long recruiterId);
    
    @Query("SELECT i FROM Internship i WHERE i.status = :status AND i.applicationDeadline >= CURRENT_DATE")
    List<Internship> findOpenInternships(@Param("status") Internship.InternshipStatus status);
    
    @Query("SELECT i FROM Internship i WHERE i.company.id = :companyId AND i.status = :status")
    List<Internship> findByCompanyAndStatus(@Param("companyId") Long companyId, @Param("status") Internship.InternshipStatus status);
}
