// backend/src/main/java/com/placement/service/impl/CampusDriveService.java
package com.placement.service.impl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.placement.model.CampusDrive;
import com.placement.model.Company;
import com.placement.repository.CampusDriveRepository;
import com.placement.repository.CompanyRepository;

@Service
public class CampusDriveService {
    
    @Autowired
    private CampusDriveRepository campusDriveRepository;
    
    @Autowired
    private CompanyRepository companyRepository;
    
    public List<CampusDrive> getAllCampusDrives() {
        return campusDriveRepository.findAll();
    }
    
    public List<CampusDrive> getOpenDrives() {
        return campusDriveRepository.findOpenDrives(CampusDrive.DriveStatus.UPCOMING);
    }
    
    public CampusDrive getCampusDriveById(Long id) {
        return campusDriveRepository.findById(id).orElse(null);
    }
    
    public CampusDrive createCampusDrive(CampusDrive campusDrive, Long companyId) {
        Company company = companyRepository.findById(companyId).orElse(null);
        campusDrive.setCompany(company);
        campusDrive.setStatus(CampusDrive.DriveStatus.UPCOMING);
        campusDrive.setCurrentRegistrations(0);
        return campusDriveRepository.save(campusDrive);
    }
    
    public CampusDrive updateCampusDrive(Long id, CampusDrive campusDriveDetails) {
        CampusDrive campusDrive = campusDriveRepository.findById(id).orElse(null);
        if (campusDrive != null) {
            campusDrive.setTitle(campusDriveDetails.getTitle());
            campusDrive.setDescription(campusDriveDetails.getDescription());
            campusDrive.setDriveDate(campusDriveDetails.getDriveDate());
            campusDrive.setRegistrationDeadline(campusDriveDetails.getRegistrationDeadline());
            campusDrive.setVenue(campusDriveDetails.getVenue());
            campusDrive.setEligibleDepartments(campusDriveDetails.getEligibleDepartments());
            campusDrive.setEligibleBatches(campusDriveDetails.getEligibleBatches());
            campusDrive.setMinCgpa(campusDriveDetails.getMinCgpa());
            campusDrive.setNoOfRounds(campusDriveDetails.getNoOfRounds());
            campusDrive.setRoundsDetails(campusDriveDetails.getRoundsDetails());
            campusDrive.setPackageOffered(campusDriveDetails.getPackageOffered());
            campusDrive.setCapacity(campusDriveDetails.getCapacity());
            campusDrive.setStatus(campusDriveDetails.getStatus());
            campusDrive.setRequirements(campusDriveDetails.getRequirements());
            campusDrive.setContactPerson(campusDriveDetails.getContactPerson());
            campusDrive.setContactEmail(campusDriveDetails.getContactEmail());
            campusDrive.setContactPhone(campusDriveDetails.getContactPhone());
            return campusDriveRepository.save(campusDrive);
        }
        return null;
    }
    
    public void deleteCampusDrive(Long id) {
        campusDriveRepository.deleteById(id);
    }
    
    public CampusDrive registerStudent(Long id) {
        CampusDrive campusDrive = campusDriveRepository.findById(id).orElse(null);
        if (campusDrive != null && campusDrive.getCurrentRegistrations() < campusDrive.getCapacity()) {
            campusDrive.setCurrentRegistrations(campusDrive.getCurrentRegistrations() + 1);
            return campusDriveRepository.save(campusDrive);
        }
        return null;
    }
}
