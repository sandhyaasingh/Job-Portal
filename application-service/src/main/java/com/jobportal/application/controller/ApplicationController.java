package com.jobportal.application.controller;

import com.jobportal.application.dto.ApplicationRequest;
import com.jobportal.application.entity.JobApplication;
import com.jobportal.application.service.ApplicationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * REST Controller for Job Application Management
 */
@RestController
@RequestMapping("/api/applications")
public class ApplicationController {

    @Autowired
    private ApplicationService applicationService;

    /**
     * Submit a job application
     */
    @PostMapping
    public ResponseEntity<?> submitApplication(@RequestBody ApplicationRequest request) {
        try {
            JobApplication application = applicationService.submitApplication(request);
            return ResponseEntity.status(HttpStatus.CREATED).body(application);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    /**
     * Get application by ID
     */
    @GetMapping("/{id}")
    public ResponseEntity<?> getApplicationById(@PathVariable Long id) {
        try {
            JobApplication application = applicationService.getApplicationById(id);
            return ResponseEntity.ok(application);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
        }
    }

    /**
     * Get all applications by job seeker
     */
    @GetMapping("/jobseeker/{jobSeekerId}")
    public ResponseEntity<List<JobApplication>> getApplicationsByJobSeeker(@PathVariable Long jobSeekerId) {
        List<JobApplication> applications = applicationService.getApplicationsByJobSeeker(jobSeekerId);
        return ResponseEntity.ok(applications);
    }

    /**
     * Get all applications for a specific job
     */
    @GetMapping("/job/{jobId}")
    public ResponseEntity<List<JobApplication>> getApplicationsByJob(@PathVariable Long jobId) {
        List<JobApplication> applications = applicationService.getApplicationsByJob(jobId);
        return ResponseEntity.ok(applications);
    }

    /**
     * Get all applications
     */
    @GetMapping
    public ResponseEntity<List<JobApplication>> getAllApplications() {
        List<JobApplication> applications = applicationService.getAllApplications();
        return ResponseEntity.ok(applications);
    }

    /**
     * Update application status (for employers)
     */
    @PatchMapping("/{id}/status")
    public ResponseEntity<?> updateApplicationStatus(@PathVariable Long id,
            @RequestBody Map<String, String> statusUpdate) {
        try {
            String status = statusUpdate.get("status");
            String notes = statusUpdate.get("notes");
            JobApplication application = applicationService.updateApplicationStatus(id, status, notes);
            return ResponseEntity.ok(application);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    /**
     * Withdraw application (job seeker)
     */
    @PatchMapping("/{id}/withdraw")
    public ResponseEntity<?> withdrawApplication(@PathVariable Long id) {
        try {
            applicationService.withdrawApplication(id);
            Map<String, String> response = new HashMap<>();
            response.put("message", "Application withdrawn successfully");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    /**
     * Delete application
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteApplication(@PathVariable Long id) {
        try {
            applicationService.deleteApplication(id);
            Map<String, String> response = new HashMap<>();
            response.put("message", "Application deleted successfully");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
        }
    }

    /**
     * Health check
     */
    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> healthCheck() {
        Map<String, String> response = new HashMap<>();
        response.put("status", "UP");
        response.put("service", "Application Service");
        return ResponseEntity.ok(response);
    }
}
