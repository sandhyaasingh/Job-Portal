package com.jobportal.application.service;

import com.jobportal.application.dto.ApplicationRequest;
import com.jobportal.application.entity.JobApplication;
import com.jobportal.application.repository.JobApplicationRepository;
import com.jobportal.application.client.NotificationClient;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class ApplicationService {

    @Autowired
    private JobApplicationRepository applicationRepository;

    @Autowired
    private NotificationClient notificationClient;

    @Transactional
    public JobApplication submitApplication(ApplicationRequest request) {
        // Check if already applied
        if (applicationRepository.existsByJobIdAndJobSeekerId(
                request.getJobId(), request.getJobSeekerId())) {
            throw new RuntimeException("You have already applied for this job");
        }

        JobApplication application = new JobApplication();
        application.setJobId(request.getJobId());
        application.setJobSeekerId(request.getJobSeekerId());
        application.setResumeId(request.getResumeId());
        application.setCoverLetter(request.getCoverLetter());
        application.setApplicantName(request.getApplicantName());
        application.setApplicantEmail(request.getApplicantEmail());
        application.setApplicantPhone(request.getApplicantPhone());
        application.setStatus(JobApplication.ApplicationStatus.SUBMITTED);

        return applicationRepository.save(application);
    }

    public JobApplication getApplicationById(Long id) {
        return applicationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Application not found with ID: " + id));
    }

    public List<JobApplication> getApplicationsByJobSeeker(Long jobSeekerId) {
        return applicationRepository.findByJobSeekerId(jobSeekerId);
    }

    public List<JobApplication> getApplicationsByJob(Long jobId) {
        return applicationRepository.findByJobId(jobId);
    }

    public List<JobApplication> getAllApplications() {
        return applicationRepository.findAll();
    }

    @Transactional
    public JobApplication updateApplicationStatus(Long id, String status, String notes) {
        JobApplication application = getApplicationById(id);
        String oldStatus = application.getStatus().toString();
        application.setStatus(JobApplication.ApplicationStatus.valueOf(status.toUpperCase()));
        if (notes != null && !notes.isEmpty()) {
            application.setNotes(notes);
        }
        JobApplication updated = applicationRepository.save(application);

        // Send notification if status changed
        if (!oldStatus.equals(status.toUpperCase())) {
            try {
                // Fetch the actual user email
                String userEmail = notificationClient.getUserEmail(application.getJobSeekerId());
                if (userEmail == null) {
                    userEmail = application.getApplicantEmail() != null ? application.getApplicantEmail()
                            : "applicant@email.com";
                }

                notificationClient.sendApplicationStatusNotification(
                        application.getJobSeekerId(),
                        userEmail,
                        application.getApplicantName() != null ? application.getApplicantName() : "Applicant",
                        "Job Position",
                        "Our Company",
                        status.toUpperCase());
                System.out.println("✅ Notification triggered for status: " + status + " to email: " + userEmail);
            } catch (Exception e) {
                System.err.println("⚠️ Failed to send notification: " + e.getMessage());
            }
        }

        return updated;
    }

    @Transactional
    public void withdrawApplication(Long id) {
        JobApplication application = getApplicationById(id);
        application.setStatus(JobApplication.ApplicationStatus.WITHDRAWN);
        applicationRepository.save(application);
    }

    @Transactional
    public void deleteApplication(Long id) {
        JobApplication application = getApplicationById(id);
        applicationRepository.delete(application);
    }
}
