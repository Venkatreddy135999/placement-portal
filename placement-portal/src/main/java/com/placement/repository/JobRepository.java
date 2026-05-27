// backend/src/main/java/com/placement/repository/JobRepository.java
package com.placement.repository;

import com.placement.model.Job;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface JobRepository extends JpaRepository<Job, Long> {
    Page<Job> findByStatus(Job.JobStatus status, Pageable pageable);
    List<Job> findByCompanyId(Long companyId);
    List<Job> findByRecruiterId(Long recruiterId);
    
    @Query("SELECT j FROM Job j WHERE j.status = 'OPEN' AND j.applicationDeadline >= :currentDate")
    List<Job> findActiveJobs(@Param("currentDate") LocalDate currentDate);
    
    @Query("SELECT j FROM Job j WHERE j.minCgpa <= :cgpa AND j.applicationDeadline >= :currentDate")
    List<Job> findEligibleJobsByCgpa(@Param("cgpa") Double cgpa, @Param("currentDate") LocalDate currentDate);
    
    @Query(value = "SELECT * FROM jobs WHERE JSON_CONTAINS(skills_required, JSON_ARRAY(:skill))", nativeQuery = true)
    List<Job> findBySkillRequired(@Param("skill") String skill);
    
    Page<Job> findByCompany_NameContainingIgnoreCase(String companyName, Pageable pageable);
    long countByStatus(Job.JobStatus status);
}