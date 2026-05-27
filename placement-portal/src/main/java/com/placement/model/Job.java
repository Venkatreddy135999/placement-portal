// backend/src/main/java/com/placement/model/Job.java
package com.placement.model;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;

@Entity
@Table(name = "jobs")
public class Job {
    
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
    
    @Column(name = "salary_range_min")
    private BigDecimal salaryRangeMin;
    
    @Column(name = "salary_range_max")
    private BigDecimal salaryRangeMax;
    
    @Enumerated(EnumType.STRING)
    private JobType jobType;
    
    @Enumerated(EnumType.STRING)
    private WorkMode workMode;
    
    @Column(name = "application_deadline")
    private LocalDate applicationDeadline;
    
    private Integer openings;
    
    @Enumerated(EnumType.STRING)
    private JobStatus status = JobStatus.DRAFT;
    
    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();
    
    @Column(name = "updated_at")
    private LocalDateTime updatedAt = LocalDateTime.now();
    
    @Column(name = "linkedin_url")
    private String linkedinUrl;
    
    @Column(name = "naukri_url")
    private String naukriUrl;
    
    @Column(name = "external_application_required")
    private Boolean externalApplicationRequired = false;
    
    public enum JobType {
        FULL_TIME, PART_TIME, INTERNSHIP, CONTRACT
    }
    
    public enum WorkMode {
        WORK_FROM_HOME, WORK_FROM_OFFICE, HYBRID
    }
    
    public enum JobStatus {
        OPEN, CLOSED, DRAFT
    }
    
    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
    
    public Job() {}
    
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
    
    public BigDecimal getSalaryRangeMin() {
        return salaryRangeMin;
    }
    
    public void setSalaryRangeMin(BigDecimal salaryRangeMin) {
        this.salaryRangeMin = salaryRangeMin;
    }
    
    public BigDecimal getSalaryRangeMax() {
        return salaryRangeMax;
    }
    
    public void setSalaryRangeMax(BigDecimal salaryRangeMax) {
        this.salaryRangeMax = salaryRangeMax;
    }
    
    public JobType getJobType() {
        return jobType;
    }
    
    public void setJobType(JobType jobType) {
        this.jobType = jobType;
    }
    
    public WorkMode getWorkMode() {
        return workMode;
    }
    
    public void setWorkMode(WorkMode workMode) {
        this.workMode = workMode;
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
    
    public JobStatus getStatus() {
        return status;
    }
    
    public void setStatus(JobStatus status) {
        this.status = status;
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
}