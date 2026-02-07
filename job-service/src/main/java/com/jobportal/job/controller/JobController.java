package com.jobportal.job.controller;

import com.jobportal.job.dto.JobRequest;
import com.jobportal.job.dto.JobSearchRequest;
import com.jobportal.job.entity.Job;
import com.jobportal.job.entity.SavedJob;
import com.jobportal.job.service.JobService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * REST Controller for Job Management
 */
@RestController
@RequestMapping("/api/jobs")
public class JobController {

    @Autowired
    private JobService jobService;

    /**
     * Create a new job posting
     */
    @PostMapping
    public ResponseEntity<?> createJob(@RequestBody JobRequest request) {
        try {
            Job job = jobService.createJob(request);
            return ResponseEntity.status(HttpStatus.CREATED).body(job);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    /**
     * Get job by ID
     */
    @GetMapping("/{id}")
    public ResponseEntity<?> getJobById(@PathVariable Long id) {
        try {
            Job job = jobService.getJobById(id);
            return ResponseEntity.ok(job);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
        }
    }

    /**
     * Get all jobs
     */
    @GetMapping
    public ResponseEntity<List<Job>> getAllJobs() {
        List<Job> jobs = jobService.getAllJobs();
        return ResponseEntity.ok(jobs);
    }

    /**
     * Get all active jobs
     */
    @GetMapping("/active")
    public ResponseEntity<List<Job>> getActiveJobs() {
        List<Job> jobs = jobService.getActiveJobs();
        return ResponseEntity.ok(jobs);
    }

    /**
     * Get jobs by employer
     */
    @GetMapping("/employer/{employerId}")
    public ResponseEntity<List<Job>> getJobsByEmployer(@PathVariable Long employerId) {
        List<Job> jobs = jobService.getJobsByEmployer(employerId);
        return ResponseEntity.ok(jobs);
    }

    /**
     * Update job
     */
    @PutMapping("/{id}")
    public ResponseEntity<?> updateJob(@PathVariable Long id, @RequestBody JobRequest request) {
        try {
            Job job = jobService.updateJob(id, request);
            return ResponseEntity.ok(job);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    /**
     * Update job status
     */
    @PatchMapping("/{id}/status")
    public ResponseEntity<?> updateJobStatus(@PathVariable Long id, @RequestBody Map<String, String> statusUpdate) {
        try {
            String status = statusUpdate.get("status");
            Job job = jobService.updateJobStatus(id, status);
            return ResponseEntity.ok(job);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    /**
     * Delete job
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteJob(@PathVariable Long id) {
        try {
            jobService.deleteJob(id);
            Map<String, String> response = new HashMap<>();
            response.put("message", "Job deleted successfully");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
        }
    }

    /**
     * Search jobs with filters
     */
    @PostMapping("/search")
    public ResponseEntity<List<Job>> searchJobs(@RequestBody JobSearchRequest searchRequest) {
        List<Job> jobs = jobService.searchJobs(searchRequest);
        return ResponseEntity.ok(jobs);
    }

    /**
     * Save/Bookmark a job
     */
    @PostMapping("/{jobId}/save")
    public ResponseEntity<?> saveJob(@PathVariable Long jobId, @RequestParam Long userId) {
        try {
            SavedJob savedJob = jobService.saveJob(jobId, userId);
            return ResponseEntity.status(HttpStatus.CREATED).body(savedJob);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    /**
     * Unsave/Remove bookmark from a job
     */
    @DeleteMapping("/{jobId}/save")
    public ResponseEntity<?> unsaveJob(@PathVariable Long jobId, @RequestParam Long userId) {
        try {
            jobService.unsaveJob(jobId, userId);
            Map<String, String> response = new HashMap<>();
            response.put("message", "Job removed from saved list");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    /**
     * Get saved jobs for a user
     */
    @GetMapping("/saved/{userId}")
    public ResponseEntity<List<Job>> getSavedJobs(@PathVariable Long userId) {
        List<Job> jobs = jobService.getSavedJobs(userId);
        return ResponseEntity.ok(jobs);
    }

    /**
     * Health check
     */
    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> healthCheck() {
        Map<String, String> response = new HashMap<>();
        response.put("status", "UP");
        response.put("service", "Job Service");
        return ResponseEntity.ok(response);
    }
}
