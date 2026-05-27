// backend/src/main/java/com/placement/model/Application.java
package com.placement.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "applications")
public class Application {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne
    @JoinColumn(name = "job_id")
    private Job job;
    
    @ManyToOne
    @JoinColumn(name = "student_id")
    private Student student;
    
    @Column(name = "applied_date")
    private LocalDateTime appliedDate = LocalDateTime.now();
    
    @Enumerated(EnumType.STRING)
    private ApplicationStatus status = ApplicationStatus.PENDING;
    
    @Column(name = "resume_used")
    private String resumeUsed;
    
    @Column(name = "ats_score")
    private Integer atsScore;
    
    @Column(name = "ai_ranking_score")
    private Double aiRankingScore;
    
    @Column(name = "recruiter_remarks", columnDefinition = "TEXT")
    private String recruiterRemarks;
    
    @Column(name = "updated_at")
    private LocalDateTime updatedAt = LocalDateTime.now();
    
    @Column(name = "linkedin_applied")
    private Boolean linkedinApplied = false;
    
    @Column(name = "naukri_applied")
    private Boolean naukriApplied = false;
    
    @Column(name = "linkedin_application_date")
    private LocalDateTime linkedinApplicationDate;
    
    @Column(name = "naukri_application_date")
    private LocalDateTime naukriApplicationDate;
    
    @Column(name = "external_application_verified")
    private Boolean externalApplicationVerified = false;
    
    @Column(name = "offer_accepted")
    private Boolean offerAccepted = false;
    
    @Column(name = "offer_accepted_date")
    private LocalDateTime offerAcceptedDate;
    
    public enum ApplicationStatus {
        PENDING, SHORTLISTED, REJECTED, INTERVIEW_SCHEDULED, SELECTED, OFFER_LETTER_SENT, JOINED
    }
    
    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
    
    public Application() {}
    
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
    public Job getJob() {
        return job;
    }
    
    public void setJob(Job job) {
        this.job = job;
    }
    
    public Student getStudent() {
        return student;
    }
    
    public void setStudent(Student student) {
        this.student = student;
    }
    
    public LocalDateTime getAppliedDate() {
        return appliedDate;
    }
    
    public void setAppliedDate(LocalDateTime appliedDate) {
        this.appliedDate = appliedDate;
    }
    
    public ApplicationStatus getStatus() {
        return status;
    }
    
    public void setStatus(ApplicationStatus status) {
        this.status = status;
    }
    
    public String getResumeUsed() {
        return resumeUsed;
    }
    
    public void setResumeUsed(String resumeUsed) {
        this.resumeUsed = resumeUsed;
    }
    
    public Integer getAtsScore() {
        return atsScore;
    }
    
    public void setAtsScore(Integer atsScore) {
        this.atsScore = atsScore;
    }
    
    public Double getAiRankingScore() {
        return aiRankingScore;
    }
    
    public void setAiRankingScore(Double aiRankingScore) {
        this.aiRankingScore = aiRankingScore;
    }
    
    public String getRecruiterRemarks() {
        return recruiterRemarks;
    }
    
    public void setRecruiterRemarks(String recruiterRemarks) {
        this.recruiterRemarks = recruiterRemarks;
    }
    
    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
    
    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
    
    public Boolean getLinkedinApplied() {
        return linkedinApplied;
    }
    
    public void setLinkedinApplied(Boolean linkedinApplied) {
        this.linkedinApplied = linkedinApplied;
    }
    
    public Boolean getNaukriApplied() {
        return naukriApplied;
    }
    
    public void setNaukriApplied(Boolean naukriApplied) {
        this.naukriApplied = naukriApplied;
    }
    
    public LocalDateTime getLinkedinApplicationDate() {
        return linkedinApplicationDate;
    }
    
    public void setLinkedinApplicationDate(LocalDateTime linkedinApplicationDate) {
        this.linkedinApplicationDate = linkedinApplicationDate;
    }
    
    public LocalDateTime getNaukriApplicationDate() {
        return naukriApplicationDate;
    }
    
    public void setNaukriApplicationDate(LocalDateTime naukriApplicationDate) {
        this.naukriApplicationDate = naukriApplicationDate;
    }
    
    public Boolean getExternalApplicationVerified() {
        return externalApplicationVerified;
    }
    
    public void setExternalApplicationVerified(Boolean externalApplicationVerified) {
        this.externalApplicationVerified = externalApplicationVerified;
    }
    
    public Boolean getOfferAccepted() {
        return offerAccepted;
    }
    
    public void setOfferAccepted(Boolean offerAccepted) {
        this.offerAccepted = offerAccepted;
    }
    
    public LocalDateTime getOfferAcceptedDate() {
        return offerAcceptedDate;
    }
    
    public void setOfferAcceptedDate(LocalDateTime offerAcceptedDate) {
        this.offerAcceptedDate = offerAcceptedDate;
    }
}