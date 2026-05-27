// backend/src/main/java/com/placement/repository/CompanyRepository.java
package com.placement.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.placement.model.Company;

@Repository
public interface CompanyRepository extends JpaRepository<Company, Long> {
    
    Optional<Company> findByName(String name);
    
    List<Company> findByIsActive(Boolean isActive);
    
    List<Company> findByIndustry(String industry);
}
