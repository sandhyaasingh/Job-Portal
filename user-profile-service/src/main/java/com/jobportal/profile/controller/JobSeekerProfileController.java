package com.jobportal.profile.controller;

import com.jobportal.profile.dto.JobSeekerProfileRequest;
import com.jobportal.profile.entity.JobSeekerProfile;
import com.jobportal.profile.service.JobSeekerProfileService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * REST Controller for Job Seeker Profile Management
 */
@RestController
@RequestMapping("/api/profiles/jobseeker")
public class JobSeekerProfileController {

    @Autowired
    private JobSeekerProfileService profileService;

    /**
     * Create a new job seeker profile
     */
    @PostMapping
    public ResponseEntity<?> createProfile(@RequestBody JobSeekerProfileRequest request) {
        try {
            JobSeekerProfile profile = profileService.createProfile(request);
            return ResponseEntity.status(HttpStatus.CREATED).body(profile);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    /**
     * Get profile by user ID
     */
    @GetMapping("/user/{userId}")
    public ResponseEntity<?> getProfileByUserId(@PathVariable Long userId) {
        try {
            JobSeekerProfile profile = profileService.getProfileByUserId(userId);
            return ResponseEntity.ok(profile);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
        }
    }

    /**
     * Get profile by ID
     */
    @GetMapping("/{id}")
    public ResponseEntity<?> getProfileById(@PathVariable Long id) {
        try {
            JobSeekerProfile profile = profileService.getProfileById(id);
            return ResponseEntity.ok(profile);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
        }
    }

    /**
     * Update profile by user ID
     */
    @PutMapping("/user/{userId}")
    public ResponseEntity<?> updateProfile(@PathVariable Long userId,
            @RequestBody JobSeekerProfileRequest request) {
        try {
            JobSeekerProfile profile = profileService.updateProfile(userId, request);
            return ResponseEntity.ok(profile);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    /**
     * Delete profile by user ID
     */
    @DeleteMapping("/user/{userId}")
    public ResponseEntity<?> deleteProfile(@PathVariable Long userId) {
        try {
            profileService.deleteProfile(userId);
            Map<String, String> response = new HashMap<>();
            response.put("message", "Profile deleted successfully");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
        }
    }

    /**
     * Get all job seeker profiles
     */
    @GetMapping
    public ResponseEntity<List<JobSeekerProfile>> getAllProfiles() {
        List<JobSeekerProfile> profiles = profileService.getAllProfiles();
        return ResponseEntity.ok(profiles);
    }

    /**
     * Health check
     */
    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> healthCheck() {
        Map<String, String> response = new HashMap<>();
        response.put("status", "UP");
        response.put("service", "Job Seeker Profile Service");
        return ResponseEntity.ok(response);
    }
}
