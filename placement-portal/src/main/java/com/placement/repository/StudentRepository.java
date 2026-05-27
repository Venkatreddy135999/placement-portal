// backend/src/main/java/com/placement/repository/StudentRepository.java
package com.placement.repository;

import com.placement.model.Student;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {
    Optional<Student> findByUserId(Long userId);
    Optional<Student> findByStudentId(String studentId);
    Optional<Student> findByUser_Email(String email);
    
    @Query("SELECT s FROM Student s WHERE s.cgpa >= :minCgpa AND s.batchYear = :batchYear")
    List<Student> findEligibleStudents(@Param("minCgpa") Double minCgpa, @Param("batchYear") Integer batchYear);
    
    @Query("SELECT s FROM Student s WHERE s.department IN :departments")
    List<Student> findByDepartments(@Param("departments") List<String> departments);
    
    @Query(value = "SELECT * FROM students WHERE JSON_CONTAINS(skills, JSON_ARRAY(:skill))", nativeQuery = true)
    List<Student> findBySkill(@Param("skill") String skill);
    
    @Query("SELECT AVG(s.cgpa) FROM Student s WHERE s.department = :department")
    Double getAverageCgpaByDepartment(@Param("department") String department);
    
    Page<Student> findByDepartment(String department, Pageable pageable);
    Page<Student> findByBatchYear(Integer batchYear, Pageable pageable);
    long countByBatchYear(Integer batchYear);
}