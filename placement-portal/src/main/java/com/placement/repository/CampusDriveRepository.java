// backend/src/main/java/com/placement/repository/CampusDriveRepository.java
package com.placement.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.placement.model.CampusDrive;

@Repository
public interface CampusDriveRepository extends JpaRepository<CampusDrive, Long> {
    
    List<CampusDrive> findByStatus(CampusDrive.DriveStatus status);
    
    List<CampusDrive> findByCompanyId(Long companyId);
    
    @Query("SELECT cd FROM CampusDrive cd WHERE cd.status = :status AND cd.registrationDeadline >= CURRENT_DATE")
    List<CampusDrive> findOpenDrives(@Param("status") CampusDrive.DriveStatus status);
    
    @Query("SELECT cd FROM CampusDrive cd WHERE cd.driveDate BETWEEN :startDate AND :endDate")
    List<CampusDrive> findDrivesBetweenDates(@Param("startDate") java.time.LocalDate startDate, @Param("endDate") java.time.LocalDate endDate);
}
