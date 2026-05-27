// backend/src/main/java/com/placement/repository/ApplicationRepository.java
package com.placement.repository;

import com.placement.model.Application;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface ApplicationRepository extends JpaRepository<Application, Long> {
    Page<Application> findByStudentId(Long studentId, Pageable pageable);
    Page<Application> findByJobId(Long jobId, Pageable pageable);
    Page<Application> findByJob_RecruiterId(Long recruiterId, Pageable pageable);
    
    @Query("SELECT a FROM Application a WHERE a.student.id = :studentId AND a.job.id = :jobId")
    Optional<Application> findByStudentAndJob(@Param("studentId") Long studentId, @Param("jobId") Long jobId);
    
    @Query("SELECT COUNT(a) FROM Application a WHERE a.job.id = :jobId AND a.status = 'SHORTLISTED'")
    long countShortlistedByJob(@Param("jobId") Long jobId);
    
    @Query("SELECT a.job.id, COUNT(a) FROM Application a GROUP BY a.job.id")
    List<Object[]> getApplicationCountByJob();
}