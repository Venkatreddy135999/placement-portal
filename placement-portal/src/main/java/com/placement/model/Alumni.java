// backend/src/main/java/com/placement/model/Alumni.java
package com.placement.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "alumni")
public class Alumni {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @OneToOne
    @JoinColumn(name = "user_id")
    private User user;
    
    @Column(name = "graduation_year")
    private Integer graduationYear;
    
    @Column(name = "current_company")
    private String currentCompany;
    
    @Column(name = "current_position")
    private String currentPosition;
    
    @Column(name = "current_location")
    private String currentLocation;
    
    @Column(name = "linkedin_url")
    private String linkedinUrl;
    
    @Column(name = "industry")
    private String industry;
    
    @Column(name = "years_of_experience")
    private Integer yearsOfExperience;
    
    @Column(name = "is_mentor")
    private Boolean isMentor = false;
    
    @Column(name = "mentorship_areas", columnDefinition = "json")
    private String mentorshipAreas;
    
    @Column(name = "is_available_for_referral")
    private Boolean isAvailableForReferral = false;
    
    @Column(name = "willing_to_conduct_mock_interviews")
    private Boolean willingToConductMockInterviews = false;
    
    @Column(name = "bio", columnDefinition = "TEXT")
    private String bio;
    
    @Column(name = "profile_picture_url")
    private String profilePictureUrl;
    
    @Column(name = "is_verified")
    private Boolean isVerified = false;
    
    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();
    
    @Column(name = "updated_at")
    private LocalDateTime updatedAt = LocalDateTime.now();
    
    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
    
    public Alumni() {}
    
    // Getters and Setters
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
    public User getUser() {
        return user;
    }
    
    public void setUser(User user) {
        this.user = user;
    }
    
    public Integer getGraduationYear() {
        return graduationYear;
    }
    
    public void setGraduationYear(Integer graduationYear) {
        this.graduationYear = graduationYear;
    }
    
    public String getCurrentCompany() {
        return currentCompany;
    }
    
    public void setCurrentCompany(String currentCompany) {
        this.currentCompany = currentCompany;
    }
    
    public String getCurrentPosition() {
        return currentPosition;
    }
    
    public void setCurrentPosition(String currentPosition) {
        this.currentPosition = currentPosition;
    }
    
    public String getCurrentLocation() {
        return currentLocation;
    }
    
    public void setCurrentLocation(String currentLocation) {
        this.currentLocation = currentLocation;
    }
    
    public String getLinkedinUrl() {
        return linkedinUrl;
    }
    
    public void setLinkedinUrl(String linkedinUrl) {
        this.linkedinUrl = linkedinUrl;
    }
    
    public String getIndustry() {
        return industry;
    }
    
    public void setIndustry(String industry) {
        this.industry = industry;
    }
    
    public Integer getYearsOfExperience() {
        return yearsOfExperience;
    }
    
    public void setYearsOfExperience(Integer yearsOfExperience) {
        this.yearsOfExperience = yearsOfExperience;
    }
    
    public Boolean getIsMentor() {
        return isMentor;
    }
    
    public void setIsMentor(Boolean isMentor) {
        this.isMentor = isMentor;
    }
    
    public String getMentorshipAreas() {
        return mentorshipAreas;
    }
    
    public void setMentorshipAreas(String mentorshipAreas) {
        this.mentorshipAreas = mentorshipAreas;
    }
    
    public Boolean getIsAvailableForReferral() {
        return isAvailableForReferral;
    }
    
    public void setIsAvailableForReferral(Boolean isAvailableForReferral) {
        this.isAvailableForReferral = isAvailableForReferral;
    }
    
    public Boolean getWillingToConductMockInterviews() {
        return willingToConductMockInterviews;
    }
    
    public void setWillingToConductMockInterviews(Boolean willingToConductMockInterviews) {
        this.willingToConductMockInterviews = willingToConductMockInterviews;
    }
    
    public String getBio() {
        return bio;
    }
    
    public void setBio(String bio) {
        this.bio = bio;
    }
    
    public String getProfilePictureUrl() {
        return profilePictureUrl;
    }
    
    public void setProfilePictureUrl(String profilePictureUrl) {
        this.profilePictureUrl = profilePictureUrl;
    }
    
    public Boolean getIsVerified() {
        return isVerified;
    }
    
    public void setIsVerified(Boolean isVerified) {
        this.isVerified = isVerified;
    }
    
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
    
    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
    
    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
    
    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
}
