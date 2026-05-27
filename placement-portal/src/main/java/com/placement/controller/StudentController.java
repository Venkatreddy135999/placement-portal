// backend/src/main/java/com/placement/controller/StudentController.java
package com.placement.controller;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.placement.dto.response.ResumeAnalysisResponse;
import com.placement.model.Application;
import com.placement.model.Job;
import com.placement.model.Student;
import com.placement.service.impl.AIService;
import com.placement.service.impl.StudentService;

import io.swagger.v3.oas.annotations.Operation;

@RestController
@RequestMapping("/students")
@PreAuthorize("hasRole('STUDENT')")
public class StudentController {
    
    private final StudentService studentService;
    private final AIService aiService;
    
    public StudentController(StudentService studentService, AIService aiService) {
        this.studentService = studentService;
        this.aiService = aiService;
    }
    
    @GetMapping("/profile")
    @Operation(summary = "Get student profile")
    public ResponseEntity<Student> getProfile() {
        return ResponseEntity.ok(studentService.getCurrentStudentProfile());
    }
    
    @PutMapping("/profile")
    @Operation(summary = "Update student profile")
    public ResponseEntity<Student> updateProfile(@RequestBody Student student) {
        return ResponseEntity.ok(studentService.updateProfile(student));
    }
    
    @PostMapping("/resume/upload")
    @Operation(summary = "Upload and analyze resume")
    public ResponseEntity<ResumeAnalysisResponse> uploadResume(@RequestParam("file") MultipartFile file) {
        return ResponseEntity.ok(studentService.uploadResume(file));
    }
    
    @GetMapping("/jobs")
    @Operation(summary = "Get eligible jobs")
    public ResponseEntity<Page<Job>> getEligibleJobs(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(studentService.getEligibleJobs(page, size));
    }
    
    @PostMapping("/jobs/{jobId}/apply")
    @Operation(summary = "Apply for a job")
    public ResponseEntity<Application> applyForJob(@PathVariable Long jobId) {
        return ResponseEntity.ok(studentService.applyForJob(jobId));
    }
    
    @GetMapping("/applications")
    @Operation(summary = "Get all applications")
    public ResponseEntity<List<Application>> getApplications() {
        return ResponseEntity.ok(studentService.getApplications());
    }
}