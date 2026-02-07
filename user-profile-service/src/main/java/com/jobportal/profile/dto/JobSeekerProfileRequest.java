package com.jobportal.profile.dto;

import java.util.List;

public class JobSeekerProfileRequest {
    private Long userId;
    private String firstName;
    private String lastName;
    private String phone;
    private String location;
    private String city;
    private String state;
    private String country;
    private String bio;
    private Integer yearsOfExperience;
    private List<SkillDTO> skills;
    private List<ExperienceDTO> experiences;
    private List<EducationDTO> educations;

    public JobSeekerProfileRequest() {}

    public JobSeekerProfileRequest(Long userId, String firstName, String lastName, String phone, String location, String city, String state, String country, String bio, Integer yearsOfExperience, List<SkillDTO> skills, List<ExperienceDTO> experiences, List<EducationDTO> educations) {
        this.userId = userId;
        this.firstName = firstName;
        this.lastName = lastName;
        this.phone = phone;
        this.location = location;
        this.city = city;
        this.state = state;
        this.country = country;
        this.bio = bio;
        this.yearsOfExperience = yearsOfExperience;
        this.skills = skills;
        this.experiences = experiences;
        this.educations = educations;
    }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public String getFirstName() { return firstName; }
    public void setFirstName(String firstName) { this.firstName = firstName; }

    public String getLastName() { return lastName; }
    public void setLastName(String lastName) { this.lastName = lastName; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }

    public String getState() { return state; }
    public void setState(String state) { this.state = state; }

    public String getCountry() { return country; }
    public void setCountry(String country) { this.country = country; }

    public String getBio() { return bio; }
    public void setBio(String bio) { this.bio = bio; }

    public Integer getYearsOfExperience() { return yearsOfExperience; }
    public void setYearsOfExperience(Integer yearsOfExperience) { this.yearsOfExperience = yearsOfExperience; }

    public List<SkillDTO> getSkills() { return skills; }
    public void setSkills(List<SkillDTO> skills) { this.skills = skills; }

    public List<ExperienceDTO> getExperiences() { return experiences; }
    public void setExperiences(List<ExperienceDTO> experiences) { this.experiences = experiences; }

    public List<EducationDTO> getEducations() { return educations; }
    public void setEducations(List<EducationDTO> educations) { this.educations = educations; }
}
