package com.placement.service.impl;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.time.LocalDate;
import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.placement.dto.response.ResumeAnalysisResponse;
import com.placement.model.Application;
import com.placement.model.Job;
import com.placement.model.Student;
import com.placement.repository.ApplicationRepository;
import com.placement.repository.JobRepository;
import com.placement.repository.StudentRepository;

@Service
public class StudentService {
    
    private static final Logger logger = LoggerFactory.getLogger(StudentService.class);
    
    private final StudentRepository studentRepository;
    private final JobRepository jobRepository;
    private final ApplicationRepository applicationRepository;
    private final AIService aiService;
    
    public StudentService(StudentRepository studentRepository, JobRepository jobRepository, 
                         ApplicationRepository applicationRepository, AIService aiService) {
        this.studentRepository = studentRepository;
        this.jobRepository = jobRepository;
        this.applicationRepository = applicationRepository;
        this.aiService = aiService;
    }
    
    public Student getCurrentStudentProfile() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email = authentication.getName();
        
        return studentRepository.findByUser_Email(email)
                .orElseThrow(() -> new RuntimeException("Student profile not found"));
    }
    
    public Student updateProfile(Student student) {
        Student existingStudent = getCurrentStudentProfile();
        
        if (student.getFullName() != null) {
            existingStudent.setFullName(student.getFullName());
        }
        if (student.getPhone() != null) {
            existingStudent.setPhone(student.getPhone());
        }
        if (student.getAddress() != null) {
            existingStudent.setAddress(student.getAddress());
        }
        if (student.getSkills() != null) {
            existingStudent.setSkills(student.getSkills());
        }
        if (student.getCertifications() != null) {
            existingStudent.setCertifications(student.getCertifications());
        }
        if (student.getProjects() != null) {
            existingStudent.setProjects(student.getProjects());
        }
        
        return studentRepository.save(existingStudent);
    }
    
    public ResumeAnalysisResponse uploadResume(MultipartFile file) {
        try {
            String resumeText = new String(file.getBytes(), StandardCharsets.UTF_8);
            Student student = getCurrentStudentProfile();
            
            ResumeAnalysisResponse response = aiService.analyzeResume(resumeText, null);
            
            student.setResumeUrl(file.getOriginalFilename());
            student.setResumeParsedData(resumeText);
            student.setAiResumeScore(response.getAtsScore());
            studentRepository.save(student);
            
            return response;
        } catch (IOException e) {
            logger.error("Error processing resume upload", e);
            throw new RuntimeException("Failed to process resume", e);
        }
    }
    
    public Page<Job> getEligibleJobs(int page, int size) {
        Student student = getCurrentStudentProfile();
        Pageable pageable = PageRequest.of(page, size);
        
        return jobRepository.findEligibleJobsByCgpa(
            student.getCgpa() != null ? student.getCgpa() : 0.0, 
            LocalDate.now()
        ).stream().skip((long) page * size).limit(size).collect(java.util.stream.Collectors.toList())
            .stream().collect(java.util.stream.Collectors.collectingAndThen(
                java.util.stream.Collectors.toList(),
                list -> new org.springframework.data.domain.PageImpl<>(list, pageable, list.size())
            ));
    }
    
    public Application applyForJob(Long jobId) {
        Student student = getCurrentStudentProfile();
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found"));
        
        if (applicationRepository.findByStudentAndJob(student.getId(), jobId).isPresent()) {
            throw new RuntimeException("Already applied for this job");
        }
        
        Application application = new Application();
        application.setStudent(student);
        application.setJob(job);
        application.setResumeUsed(student.getResumeUrl());
        
        return applicationRepository.save(application);
    }
    
    public List<Application> getApplications() {
        Student student = getCurrentStudentProfile();
        return applicationRepository.findByStudentId(student.getId(), Pageable.unpaged()).getContent();
    }
}
