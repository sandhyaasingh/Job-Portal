package com.jobportal.job.service;

import com.jobportal.job.dto.JobRequest;
import com.jobportal.job.dto.JobSearchRequest;
import com.jobportal.job.entity.Job;
import com.jobportal.job.entity.SavedJob;
import com.jobportal.job.repository.JobRepository;
import com.jobportal.job.repository.SavedJobRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class JobService {

    @Autowired
    private JobRepository jobRepository;

    @Autowired
    private SavedJobRepository savedJobRepository;

    @Transactional
    public Job createJob(JobRequest request) {
        Job job = new Job();
        mapRequestToJob(request, job);
        job.setStatus(Job.JobStatus.ACTIVE);
        return jobRepository.save(job);
    }

    public Job getJobById(Long id) {
        return jobRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Job not found with ID: " + id));
    }

    public List<Job> getAllJobs() {
        return jobRepository.findAll();
    }

    public List<Job> getActiveJobs() {
        return jobRepository.findByStatus(Job.JobStatus.ACTIVE);
    }

    public List<Job> getJobsByEmployer(Long employerId) {
        return jobRepository.findByEmployerId(employerId);
    }

    @Transactional
    public Job updateJob(Long id, JobRequest request) {
        Job job = getJobById(id);
        mapRequestToJob(request, job);
        return jobRepository.save(job);
    }

    @Transactional
    public Job updateJobStatus(Long id, String status) {
        Job job = getJobById(id);
        job.setStatus(Job.JobStatus.valueOf(status.toUpperCase()));
        return jobRepository.save(job);
    }

    @Transactional
    public void deleteJob(Long id) {
        Job job = getJobById(id);
        jobRepository.delete(job);
    }

    public List<Job> searchJobs(JobSearchRequest searchRequest) {
        Job.JobType jobType = null;
        if (searchRequest.getJobType() != null) {
            try {
                jobType = Job.JobType.valueOf(searchRequest.getJobType().toUpperCase());
            } catch (IllegalArgumentException e) {
                // Invalid job type, will be null in query
            }
        }

        Job.ExperienceLevel experienceLevel = null;
        if (searchRequest.getExperienceLevel() != null) {
            try {
                experienceLevel = Job.ExperienceLevel.valueOf(searchRequest.getExperienceLevel().toUpperCase());
            } catch (IllegalArgumentException e) {
                // Invalid experience level, will be null in query
            }
        }

        return jobRepository.searchJobs(
                searchRequest.getKeyword(),
                searchRequest.getLocation(),
                searchRequest.getCity(),
                jobType,
                experienceLevel,
                searchRequest.getCategory(),
                searchRequest.getRemoteOnly());
    }

    @Transactional
    public SavedJob saveJob(Long jobId, Long userId) {
        // Check if job exists
        getJobById(jobId);

        // Check if already saved
        if (savedJobRepository.existsByJobIdAndUserId(jobId, userId)) {
            throw new RuntimeException("Job already saved by this user");
        }

        SavedJob savedJob = new SavedJob();
        savedJob.setJobId(jobId);
        savedJob.setUserId(userId);
        return savedJobRepository.save(savedJob);
    }

    @Transactional
    public void unsaveJob(Long jobId, Long userId) {
        savedJobRepository.deleteByJobIdAndUserId(jobId, userId);
    }

    public List<Job> getSavedJobs(Long userId) {
        List<SavedJob> savedJobs = savedJobRepository.findByUserId(userId);
        return savedJobs.stream()
                .map(savedJob -> jobRepository.findById(savedJob.getJobId()).orElse(null))
                .filter(job -> job != null)
                .collect(Collectors.toList());
    }

    private void mapRequestToJob(JobRequest request, Job job) {
        job.setEmployerId(request.getEmployerId());
        job.setTitle(request.getTitle());
        job.setDescription(request.getDescription());
        job.setRequirements(request.getRequirements());
        job.setResponsibilities(request.getResponsibilities());
        job.setLocation(request.getLocation());
        job.setCity(request.getCity());
        job.setState(request.getState());
        job.setCountry(request.getCountry());

        if (request.getJobType() != null) {
            job.setJobType(Job.JobType.valueOf(request.getJobType().toUpperCase()));
        }

        if (request.getExperienceLevel() != null) {
            job.setExperienceLevel(Job.ExperienceLevel.valueOf(request.getExperienceLevel().toUpperCase()));
        }

        job.setSalaryMin(request.getSalaryMin());
        job.setSalaryMax(request.getSalaryMax());
        job.setSalaryCurrency(request.getSalaryCurrency());

        if (request.getSalaryPeriod() != null) {
            job.setSalaryPeriod(Job.SalaryPeriod.valueOf(request.getSalaryPeriod().toUpperCase()));
        }

        job.setCategory(request.getCategory());
        job.setIndustry(request.getIndustry());
        job.setCompanyName(request.getCompanyName());
        job.setNumberOfOpenings(request.getNumberOfOpenings());
        job.setExpiryDate(request.getExpiryDate());
        job.setSkillsRequired(request.getSkillsRequired());
        job.setBenefits(request.getBenefits());
        job.setRemoteAllowed(request.getRemoteAllowed());
    }
}
