// backend/src/main/java/com/placement/service/impl/AlumniService.java
package com.placement.service.impl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.placement.model.Alumni;
import com.placement.model.User;
import com.placement.repository.AlumniRepository;
import com.placement.repository.UserRepository;

@Service
public class AlumniService {
    
    @Autowired
    private AlumniRepository alumniRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    public List<Alumni> getAllAlumni() {
        return alumniRepository.findAll();
    }
    
    public List<Alumni> getVerifiedMentors() {
        return alumniRepository.findVerifiedMentors();
    }
    
    public List<Alumni> getAvailableForReferral() {
        return alumniRepository.findAvailableForReferral();
    }
    
    public Alumni getAlumniById(Long id) {
        return alumniRepository.findById(id).orElse(null);
    }
    
    public Alumni createAlumni(Alumni alumni, Long userId) {
        User user = userRepository.findById(userId).orElse(null);
        alumni.setUser(user);
        alumni.setIsVerified(false);
        return alumniRepository.save(alumni);
    }
    
    public Alumni updateAlumni(Long id, Alumni alumniDetails) {
        Alumni alumni = alumniRepository.findById(id).orElse(null);
        if (alumni != null) {
            alumni.setGraduationYear(alumniDetails.getGraduationYear());
            alumni.setCurrentCompany(alumniDetails.getCurrentCompany());
            alumni.setCurrentPosition(alumniDetails.getCurrentPosition());
            alumni.setCurrentLocation(alumniDetails.getCurrentLocation());
            alumni.setLinkedinUrl(alumniDetails.getLinkedinUrl());
            alumni.setIndustry(alumniDetails.getIndustry());
            alumni.setYearsOfExperience(alumniDetails.getYearsOfExperience());
            alumni.setIsMentor(alumniDetails.getIsMentor());
            alumni.setMentorshipAreas(alumniDetails.getMentorshipAreas());
            alumni.setIsAvailableForReferral(alumniDetails.getIsAvailableForReferral());
            alumni.setWillingToConductMockInterviews(alumniDetails.getWillingToConductMockInterviews());
            alumni.setBio(alumniDetails.getBio());
            alumni.setProfilePictureUrl(alumniDetails.getProfilePictureUrl());
            return alumniRepository.save(alumni);
        }
        return null;
    }
    
    public Alumni verifyAlumni(Long id) {
        Alumni alumni = alumniRepository.findById(id).orElse(null);
        if (alumni != null) {
            alumni.setIsVerified(true);
            return alumniRepository.save(alumni);
        }
        return null;
    }
    
    public void deleteAlumni(Long id) {
        alumniRepository.deleteById(id);
    }
    
    public List<Alumni> getAlumniByGraduationYear(Integer year) {
        return alumniRepository.findByGraduationYear(year);
    }
    
    public List<Alumni> getAlumniByCompany(String company) {
        return alumniRepository.findByCurrentCompany(company);
    }
}
