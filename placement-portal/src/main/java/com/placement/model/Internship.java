// backend/src/main/java/com/placement/model/Internship.java
package com.placement.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "internships")
public class Internship {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne
    @JoinColumn(name = "company_id")
    private Company company;
    
    @ManyToOne
    @JoinColumn(name = "recruiter_id")
    private Recruiter recruiter;
    
    @Column(nullable = false)
    private String title;
    
    @Column(columnDefinition = "TEXT")
    private String description;
    
    @Column(columnDefinition = "json")
    private String requirements;
    
    @Column(name = "skills_required", columnDefinition = "json")
    private String skillsRequired;
    
    @Column(name = "min_cgpa")
    private Double minCgpa;
    
    @Column(name = "eligible_departments", columnDefinition = "json")
    private String eligibleDepartments;
    
    @Column(name = "eligible_batches", columnDefinition = "json")
    private String eligibleBatches;
    
    private String location;
    
    @Column(name = "stipend_min")
    private BigDecimal stipendMin;
    
    @Column(name = "stipend_max")
    private BigDecimal stipendMax;
    
    @Enumerated(EnumType.STRING)
    private InternshipType internshipType;
    
    @Enumerated(EnumType.STRING)
    private WorkMode workMode;
    
    @Column(name = "start_date")
    private LocalDate startDate;
    
    @Column(name = "end_date")
    private LocalDate endDate;
    
    @Column(name = "application_deadline")
    private LocalDate applicationDeadline;
    
    private Integer openings;
    
    @Column(name = "duration_months")
    private Integer durationMonths;
    
    @Column(name = "is_paid")
    private Boolean isPaid = true;
    
    @Enumerated(EnumType.STRING)
    private InternshipStatus status = InternshipStatus.DRAFT;
    
    @Column(name = "linkedin_url")
    private String linkedinUrl;
    
    @Column(name = "naukri_url")
    private String naukriUrl;
    
    @Column(name = "external_application_required")
    private Boolean externalApplicationRequired = false;
    
    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();
    
    @Column(name = "updated_at")
    private LocalDateTime updatedAt = LocalDateTime.now();
    
    public enum InternshipType {
        FULL_TIME, PART_TIME, REMOTE, ON_SITE, HYBRID
    }
    
    public enum WorkMode {
        WORK_FROM_HOME, WORK_FROM_OFFICE, HYBRID
    }
    
    public enum InternshipStatus {
        OPEN, CLOSED, DRAFT
    }
    
    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
    
    public Internship() {}
    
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
    
    public Recruiter getRecruiter() {
        return recruiter;
    }
    
    public void setRecruiter(Recruiter recruiter) {
        this.recruiter = recruiter;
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
    
    public String getRequirements() {
        return requirements;
    }
    
    public void setRequirements(String requirements) {
        this.requirements = requirements;
    }
    
    public String getSkillsRequired() {
        return skillsRequired;
    }
    
    public void setSkillsRequired(String skillsRequired) {
        this.skillsRequired = skillsRequired;
    }
    
    public Double getMinCgpa() {
        return minCgpa;
    }
    
    public void setMinCgpa(Double minCgpa) {
        this.minCgpa = minCgpa;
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
    
    public String getLocation() {
        return location;
    }
    
    public void setLocation(String location) {
        this.location = location;
    }
    
    public BigDecimal getStipendMin() {
        return stipendMin;
    }
    
    public void setStipendMin(BigDecimal stipendMin) {
        this.stipendMin = stipendMin;
    }
    
    public BigDecimal getStipendMax() {
        return stipendMax;
    }
    
    public void setStipendMax(BigDecimal stipendMax) {
        this.stipendMax = stipendMax;
    }
    
    public InternshipType getInternshipType() {
        return internshipType;
    }
    
    public void setInternshipType(InternshipType internshipType) {
        this.internshipType = internshipType;
    }
    
    public WorkMode getWorkMode() {
        return workMode;
    }
    
    public void setWorkMode(WorkMode workMode) {
        this.workMode = workMode;
    }
    
    public LocalDate getStartDate() {
        return startDate;
    }
    
    public void setStartDate(LocalDate startDate) {
        this.startDate = startDate;
    }
    
    public LocalDate getEndDate() {
        return endDate;
    }
    
    public void setEndDate(LocalDate endDate) {
        this.endDate = endDate;
    }
    
    public LocalDate getApplicationDeadline() {
        return applicationDeadline;
    }
    
    public void setApplicationDeadline(LocalDate applicationDeadline) {
        this.applicationDeadline = applicationDeadline;
    }
    
    public Integer getOpenings() {
        return openings;
    }
    
    public void setOpenings(Integer openings) {
        this.openings = openings;
    }
    
    public Integer getDurationMonths() {
        return durationMonths;
    }
    
    public void setDurationMonths(Integer durationMonths) {
        this.durationMonths = durationMonths;
    }
    
    public Boolean getIsPaid() {
        return isPaid;
    }
    
    public void setIsPaid(Boolean isPaid) {
        this.isPaid = isPaid;
    }
    
    public InternshipStatus getStatus() {
        return status;
    }
    
    public void setStatus(InternshipStatus status) {
        this.status = status;
    }
    
    public String getLinkedinUrl() {
        return linkedinUrl;
    }
    
    public void setLinkedinUrl(String linkedinUrl) {
        this.linkedinUrl = linkedinUrl;
    }
    
    public String getNaukriUrl() {
        return naukriUrl;
    }
    
    public void setNaukriUrl(String naukriUrl) {
        this.naukriUrl = naukriUrl;
    }
    
    public Boolean getExternalApplicationRequired() {
        return externalApplicationRequired;
    }
    
    public void setExternalApplicationRequired(Boolean externalApplicationRequired) {
        this.externalApplicationRequired = externalApplicationRequired;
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
