package com.jobportal.profile.service;

import com.jobportal.profile.dto.*;
import com.jobportal.profile.entity.*;
import com.jobportal.profile.repository.JobSeekerProfileRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.ArrayList;
import java.util.List;

@Service
public class JobSeekerProfileService {

    @Autowired
    private JobSeekerProfileRepository profileRepository;

    @Transactional
    public JobSeekerProfile createProfile(JobSeekerProfileRequest request) {
        if (profileRepository.existsByUserId(request.getUserId())) {
            throw new RuntimeException("Profile already exists for user ID: " + request.getUserId());
        }

        JobSeekerProfile profile = new JobSeekerProfile();
        profile.setUserId(request.getUserId());
        profile.setFirstName(request.getFirstName());
        profile.setLastName(request.getLastName());
        profile.setPhone(request.getPhone());
        profile.setLocation(request.getLocation());
        profile.setCity(request.getCity());
        profile.setState(request.getState());
        profile.setCountry(request.getCountry());
        profile.setBio(request.getBio());
        profile.setYearsOfExperience(request.getYearsOfExperience());

        // Add skills
        if (request.getSkills() != null) {
            List<Skill> skills = new ArrayList<>();
            for (SkillDTO skillDTO : request.getSkills()) {
                Skill skill = new Skill();
                skill.setName(skillDTO.getName());
                skill.setProficiencyLevel(skillDTO.getProficiencyLevel());
                skill.setYearsOfExperience(skillDTO.getYearsOfExperience());
                skill.setJobSeekerProfile(profile);
                skills.add(skill);
            }
            profile.setSkills(skills);
        }

        // Add experiences
        if (request.getExperiences() != null) {
            List<Experience> experiences = new ArrayList<>();
            for (ExperienceDTO expDTO : request.getExperiences()) {
                Experience exp = new Experience();
                exp.setJobTitle(expDTO.getJobTitle());
                exp.setCompany(expDTO.getCompany());
                exp.setLocation(expDTO.getLocation());
                exp.setStartDate(expDTO.getStartDate());
                exp.setEndDate(expDTO.getEndDate());
                exp.setCurrentlyWorking(expDTO.getCurrentlyWorking());
                exp.setDescription(expDTO.getDescription());
                exp.setJobSeekerProfile(profile);
                experiences.add(exp);
            }
            profile.setExperiences(experiences);
        }

        // Add educations
        if (request.getEducations() != null) {
            List<Education> educations = new ArrayList<>();
            for (EducationDTO eduDTO : request.getEducations()) {
                Education edu = new Education();
                edu.setDegree(eduDTO.getDegree());
                edu.setInstitution(eduDTO.getInstitution());
                edu.setFieldOfStudy(eduDTO.getFieldOfStudy());
                edu.setStartDate(eduDTO.getStartDate());
                edu.setEndDate(eduDTO.getEndDate());
                edu.setCurrentlyStudying(eduDTO.getCurrentlyStudying());
                edu.setGpa(eduDTO.getGpa());
                edu.setDescription(eduDTO.getDescription());
                edu.setJobSeekerProfile(profile);
                educations.add(edu);
            }
            profile.setEducations(educations);
        }

        return profileRepository.save(profile);
    }

    public JobSeekerProfile getProfileByUserId(Long userId) {
        return profileRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Profile not found for user ID: " + userId));
    }

    public JobSeekerProfile getProfileById(Long id) {
        return profileRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Profile not found for ID: " + id));
    }

    @Transactional
    public JobSeekerProfile updateProfile(Long userId, JobSeekerProfileRequest request) {
        JobSeekerProfile profile = getProfileByUserId(userId);

        profile.setFirstName(request.getFirstName());
        profile.setLastName(request.getLastName());
        profile.setPhone(request.getPhone());
        profile.setLocation(request.getLocation());
        profile.setCity(request.getCity());
        profile.setState(request.getState());
        profile.setCountry(request.getCountry());
        profile.setBio(request.getBio());
        profile.setYearsOfExperience(request.getYearsOfExperience());

        // Update skills - clear and re-add
        if (request.getSkills() != null) {
            profile.getSkills().clear();
            for (SkillDTO skillDTO : request.getSkills()) {
                Skill skill = new Skill();
                skill.setName(skillDTO.getName());
                skill.setProficiencyLevel(skillDTO.getProficiencyLevel());
                skill.setYearsOfExperience(skillDTO.getYearsOfExperience());
                skill.setJobSeekerProfile(profile);
                profile.getSkills().add(skill);
            }
        }

        // Update experiences
        if (request.getExperiences() != null) {
            profile.getExperiences().clear();
            for (ExperienceDTO expDTO : request.getExperiences()) {
                Experience exp = new Experience();
                exp.setJobTitle(expDTO.getJobTitle());
                exp.setCompany(expDTO.getCompany());
                exp.setLocation(expDTO.getLocation());
                exp.setStartDate(expDTO.getStartDate());
                exp.setEndDate(expDTO.getEndDate());
                exp.setCurrentlyWorking(expDTO.getCurrentlyWorking());
                exp.setDescription(expDTO.getDescription());
                exp.setJobSeekerProfile(profile);
                profile.getExperiences().add(exp);
            }
        }

        // Update educations
        if (request.getEducations() != null) {
            profile.getEducations().clear();
            for (EducationDTO eduDTO : request.getEducations()) {
                Education edu = new Education();
                edu.setDegree(eduDTO.getDegree());
                edu.setInstitution(eduDTO.getInstitution());
                edu.setFieldOfStudy(eduDTO.getFieldOfStudy());
                edu.setStartDate(eduDTO.getStartDate());
                edu.setEndDate(eduDTO.getEndDate());
                edu.setCurrentlyStudying(eduDTO.getCurrentlyStudying());
                edu.setGpa(eduDTO.getGpa());
                edu.setDescription(eduDTO.getDescription());
                edu.setJobSeekerProfile(profile);
                profile.getEducations().add(edu);
            }
        }

        return profileRepository.save(profile);
    }

    @Transactional
    public void deleteProfile(Long userId) {
        JobSeekerProfile profile = getProfileByUserId(userId);
        profileRepository.delete(profile);
    }

    public List<JobSeekerProfile> getAllProfiles() {
        return profileRepository.findAll();
    }
}
