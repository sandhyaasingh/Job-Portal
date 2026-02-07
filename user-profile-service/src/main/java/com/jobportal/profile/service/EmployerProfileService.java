package com.jobportal.profile.service;

import com.jobportal.profile.dto.EmployerProfileRequest;
import com.jobportal.profile.entity.EmployerProfile;
import com.jobportal.profile.repository.EmployerProfileRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class EmployerProfileService {

    @Autowired
    private EmployerProfileRepository profileRepository;

    @Transactional
    public EmployerProfile createProfile(EmployerProfileRequest request) {
        if (profileRepository.existsByUserId(request.getUserId())) {
            throw new RuntimeException("Profile already exists for user ID: " + request.getUserId());
        }

        EmployerProfile profile = new EmployerProfile();
        profile.setUserId(request.getUserId());
        profile.setCompanyName(request.getCompanyName());
        profile.setCompanyDescription(request.getCompanyDescription());
        profile.setIndustry(request.getIndustry());
        profile.setLocation(request.getLocation());
        profile.setCity(request.getCity());
        profile.setState(request.getState());
        profile.setCountry(request.getCountry());
        profile.setWebsite(request.getWebsite());
        profile.setCompanySize(request.getCompanySize());
        profile.setFoundedYear(request.getFoundedYear());
        profile.setContactEmail(request.getContactEmail());
        profile.setContactPhone(request.getContactPhone());

        return profileRepository.save(profile);
    }

    public EmployerProfile getProfileByUserId(Long userId) {
        return profileRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Profile not found for user ID: " + userId));
    }

    public EmployerProfile getProfileById(Long id) {
        return profileRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Profile not found for ID: " + id));
    }

    @Transactional
    public EmployerProfile updateProfile(Long userId, EmployerProfileRequest request) {
        EmployerProfile profile = getProfileByUserId(userId);

        profile.setCompanyName(request.getCompanyName());
        profile.setCompanyDescription(request.getCompanyDescription());
        profile.setIndustry(request.getIndustry());
        profile.setLocation(request.getLocation());
        profile.setCity(request.getCity());
        profile.setState(request.getState());
        profile.setCountry(request.getCountry());
        profile.setWebsite(request.getWebsite());
        profile.setCompanySize(request.getCompanySize());
        profile.setFoundedYear(request.getFoundedYear());
        profile.setContactEmail(request.getContactEmail());
        profile.setContactPhone(request.getContactPhone());

        return profileRepository.save(profile);
    }

    @Transactional
    public void deleteProfile(Long userId) {
        EmployerProfile profile = getProfileByUserId(userId);
        profileRepository.delete(profile);
    }

    public List<EmployerProfile> getAllProfiles() {
        return profileRepository.findAll();
    }
}
