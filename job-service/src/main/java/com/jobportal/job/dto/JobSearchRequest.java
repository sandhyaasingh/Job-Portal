package com.jobportal.job.dto;

public class JobSearchRequest {
    private String keyword; // Search in title, description, company
    private String location;
    private String city;
    private String state;
    private String jobType;
    private String experienceLevel;
    private String category;
    private String industry;
    private Boolean remoteOnly;
    private String skills; // Comma-separated skills to match

    public JobSearchRequest() {}

    public JobSearchRequest(String keyword, String location, String city, String state, String jobType, String experienceLevel, String category, String industry, Boolean remoteOnly, String skills) {
        this.keyword = keyword;
        this.location = location;
        this.city = city;
        this.state = state;
        this.jobType = jobType;
        this.experienceLevel = experienceLevel;
        this.category = category;
        this.industry = industry;
        this.remoteOnly = remoteOnly;
        this.skills = skills;
    }

    public String getKeyword() { return keyword; }
    public void setKeyword(String keyword) { this.keyword = keyword; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }

    public String getState() { return state; }
    public void setState(String state) { this.state = state; }

    public String getJobType() { return jobType; }
    public void setJobType(String jobType) { this.jobType = jobType; }

    public String getExperienceLevel() { return experienceLevel; }
    public void setExperienceLevel(String experienceLevel) { this.experienceLevel = experienceLevel; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getIndustry() { return industry; }
    public void setIndustry(String industry) { this.industry = industry; }

    public Boolean getRemoteOnly() { return remoteOnly; }
    public void setRemoteOnly(Boolean remoteOnly) { this.remoteOnly = remoteOnly; }

    public String getSkills() { return skills; }
    public void setSkills(String skills) { this.skills = skills; }
}
