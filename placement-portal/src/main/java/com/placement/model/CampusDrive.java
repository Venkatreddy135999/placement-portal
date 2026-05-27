// backend/src/main/java/com/placement/model/CampusDrive.java
package com.placement.model;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "campus_drives")
public class CampusDrive {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne
    @JoinColumn(name = "company_id")
    private Company company;
    
    @Column(nullable = false)
    private String title;
    
    @Column(columnDefinition = "TEXT")
    private String description;
    
    @Column(name = "drive_date")
    private LocalDate driveDate;
    
    @Column(name = "registration_deadline")
    private LocalDate registrationDeadline;
    
    private String venue;
    
    @Column(name = "eligible_departments", columnDefinition = "json")
    private String eligibleDepartments;
    
    @Column(name = "eligible_batches", columnDefinition = "json")
    private String eligibleBatches;
    
    @Column(name = "min_cgpa")
    private Double minCgpa;
    
    @Column(name = "no_of_rounds")
    private Integer noOfRounds;
    
    @Column(name = "rounds_details", columnDefinition = "json")
    private String roundsDetails;
    
    @Column(name = "package_offered")
    private String packageOffered;
    
    private Integer capacity;
    
    @Column(name = "current_registrations")
    private Integer currentRegistrations = 0;
    
    @Enumerated(EnumType.STRING)
    private DriveStatus status = DriveStatus.UPCOMING;
    
    @Column(name = "requirements", columnDefinition = "json")
    private String requirements;
    
    @Column(name = "contact_person")
    private String contactPerson;
    
    @Column(name = "contact_email")
    private String contactEmail;
    
    @Column(name = "contact_phone")
    private String contactPhone;
    
    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();
    
    @Column(name = "updated_at")
    private LocalDateTime updatedAt = LocalDateTime.now();
    
    public enum DriveStatus {
        UPCOMING, ONGOING, COMPLETED, CANCELLED
    }
    
    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
    
    public CampusDrive() {}
    
    // Getters and Setters
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
    public Company getCompany() {
        return company;
    }
    
    public void setCompany(Company company) {
        this.company = company;
    }
    
    public String getTitle() {
        return title;
    }
    
    public void setTitle(String title) {
        this.title = title;
    }
    
    public String getDescription() {
        return description;
    }
    
    public void setDescription(String description) {
        this.description = description;
    }
    
    public LocalDate getDriveDate() {
        return driveDate;
    }
    
    public void setDriveDate(LocalDate driveDate) {
        this.driveDate = driveDate;
    }
    
    public LocalDate getRegistrationDeadline() {
        return registrationDeadline;
    }
    
    public void setRegistrationDeadline(LocalDate registrationDeadline) {
        this.registrationDeadline = registrationDeadline;
    }
    
    public String getVenue() {
        return venue;
    }
    
    public void setVenue(String venue) {
        this.venue = venue;
    }
    
    public String getEligibleDepartments() {
        return eligibleDepartments;
    }
    
    public void setEligibleDepartments(String eligibleDepartments) {
        this.eligibleDepartments = eligibleDepartments;
    }
    
    public String getEligibleBatches() {
        return eligibleBatches;
    }
    
    public void setEligibleBatches(String eligibleBatches) {
        this.eligibleBatches = eligibleBatches;
    }
    
    public Double getMinCgpa() {
        return minCgpa;
    }
    
    public void setMinCgpa(Double minCgpa) {
        this.minCgpa = minCgpa;
    }
    
    public Integer getNoOfRounds() {
        return noOfRounds;
    }
    
    public void setNoOfRounds(Integer noOfRounds) {
        this.noOfRounds = noOfRounds;
    }
    
    public String getRoundsDetails() {
        return roundsDetails;
    }
    
    public void setRoundsDetails(String roundsDetails) {
        this.roundsDetails = roundsDetails;
    }
    
    public String getPackageOffered() {
        return packageOffered;
    }
    
    public void setPackageOffered(String packageOffered) {
        this.packageOffered = packageOffered;
    }
    
    public Integer getCapacity() {
        return capacity;
    }
    
    public void setCapacity(Integer capacity) {
        this.capacity = capacity;
    }
    
    public Integer getCurrentRegistrations() {
        return currentRegistrations;
    }
    
    public void setCurrentRegistrations(Integer currentRegistrations) {
        this.currentRegistrations = currentRegistrations;
    }
    
    public DriveStatus getStatus() {
        return status;
    }
    
    public void setStatus(DriveStatus status) {
        this.status = status;
    }
    
    public String getRequirements() {
        return requirements;
    }
    
    public void setRequirements(String requirements) {
        this.requirements = requirements;
    }
    
    public String getContactPerson() {
        return contactPerson;
    }
    
    public void setContactPerson(String contactPerson) {
        this.contactPerson = contactPerson;
    }
    
    public String getContactEmail() {
        return contactEmail;
    }
    
    public void setContactEmail(String contactEmail) {
        this.contactEmail = contactEmail;
    }
    
    public String getContactPhone() {
        return contactPhone;
    }
    
    public void setContactPhone(String contactPhone) {
        this.contactPhone = contactPhone;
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
