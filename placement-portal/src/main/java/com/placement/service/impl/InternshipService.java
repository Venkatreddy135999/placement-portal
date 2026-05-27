// backend/src/main/java/com/placement/service/impl/InternshipService.java
package com.placement.service.impl;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.placement.model.Company;
import com.placement.model.Internship;
import com.placement.model.Recruiter;
import com.placement.repository.CompanyRepository;
import com.placement.repository.InternshipRepository;
import com.placement.repository.RecruiterRepository;

@Service
public class InternshipService {
    
    @Autowired
    private InternshipRepository internshipRepository;
    
    @Autowired
    private CompanyRepository companyRepository;
    
    @Autowired
    private RecruiterRepository recruiterRepository;
    
    public List<Internship> getAllInternships() {
        return internshipRepository.findAll();
    }
    
    public List<Internship> getOpenInternships() {
        return internshipRepository.findOpenInternships(Internship.InternshipStatus.OPEN);
    }
    
    public Internship getInternshipById(Long id) {
        return internshipRepository.findById(id).orElse(null);
    }
    
    public Internship createInternship(Internship internship, Long companyId, Long recruiterId) {
        Company company = companyRepository.findById(companyId).orElse(null);
        Recruiter recruiter = recruiterRepository.findById(recruiterId).orElse(null);
        
        internship.setCompany(company);
        internship.setRecruiter(recruiter);
        internship.setStatus(Internship.InternshipStatus.OPEN);
        
        return internshipRepository.save(internship);
    }
    
    public Internship updateInternship(Long id, Internship internshipDetails) {
        Internship internship = internshipRepository.findById(id).orElse(null);
        if (internship != null) {
            internship.setTitle(internshipDetails.getTitle());
            internship.setDescription(internshipDetails.getDescription());
            internship.setRequirements(internshipDetails.getRequirements());
            internship.setSkillsRequired(internshipDetails.getSkillsRequired());
            internship.setMinCgpa(internshipDetails.getMinCgpa());
            internship.setEligibleDepartments(internshipDetails.getEligibleDepartments());
            internship.setEligibleBatches(internshipDetails.getEligibleBatches());
            internship.setLocation(internshipDetails.getLocation());
            internship.setStipendMin(internshipDetails.getStipendMin());
            internship.setStipendMax(internshipDetails.getStipendMax());
            internship.setInternshipType(internshipDetails.getInternshipType());
            internship.setWorkMode(internshipDetails.getWorkMode());
            internship.setStartDate(internshipDetails.getStartDate());
            internship.setEndDate(internshipDetails.getEndDate());
            internship.setApplicationDeadline(internshipDetails.getApplicationDeadline());
            internship.setOpenings(internshipDetails.getOpenings());
            internship.setDurationMonths(internshipDetails.getDurationMonths());
            internship.setIsPaid(internshipDetails.getIsPaid());
            internship.setStatus(internshipDetails.getStatus());
            internship.setLinkedinUrl(internshipDetails.getLinkedinUrl());
            internship.setNaukriUrl(internshipDetails.getNaukriUrl());
            internship.setExternalApplicationRequired(internshipDetails.getExternalApplicationRequired());
            return internshipRepository.save(internship);
        }
        return null;
    }
    
    public void deleteInternship(Long id) {
        internshipRepository.deleteById(id);
    }
    
    public List<Internship> getInternshipsByCompany(Long companyId) {
        return internshipRepository.findByCompanyId(companyId);
    }
    
    public List<Internship> getInternshipsByRecruiter(Long recruiterId) {
        return internshipRepository.findByRecruiterId(recruiterId);
    }
    
    public List<Internship> searchInternships(String keyword, String location) {
        // Implement search logic
        return internshipRepository.findAll();
    }
}
