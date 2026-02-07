package com.jobportal.job.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

public class JobRequest {
    private Long employerId;
    private String title;
    private String description;
    private String requirements;
    private String responsibilities;
    private String location;
    private String city;
    private String state;
    private String country;
    private String jobType; // FULL_TIME, PART_TIME, CONTRACT, INTERNSHIP, REMOTE, FREELANCE
    private String experienceLevel; // ENTRY, MID, SENIOR, LEAD, EXECUTIVE
    private BigDecimal salaryMin;
    private BigDecimal salaryMax;
    private String salaryCurrency;
    private String salaryPeriod; // HOURLY, MONTHLY, YEARLY
    private String category;
    private String industry;
    private String companyName;
    private Integer numberOfOpenings;
    private LocalDate expiryDate;
    private String skillsRequired;
    private String benefits;
    private Boolean remoteAllowed;

    public JobRequest() {}

    public JobRequest(Long employerId, String title, String description, String requirements, String responsibilities, String location, String city, String state, String country, String jobType, String experienceLevel, BigDecimal salaryMin, BigDecimal salaryMax, String salaryCurrency, String salaryPeriod, String category, String industry, String companyName, Integer numberOfOpenings, LocalDate expiryDate, String skillsRequired, String benefits, Boolean remoteAllowed) {
        this.employerId = employerId;
        this.title = title;
        this.description = description;
        this.requirements = requirements;
        this.responsibilities = responsibilities;
        this.location = location;
        this.city = city;
        this.state = state;
        this.country = country;
        this.jobType = jobType;
        this.experienceLevel = experienceLevel;
        this.salaryMin = salaryMin;
        this.salaryMax = salaryMax;
        this.salaryCurrency = salaryCurrency;
        this.salaryPeriod = salaryPeriod;
        this.category = category;
        this.industry = industry;
        this.companyName = companyName;
        this.numberOfOpenings = numberOfOpenings;
        this.expiryDate = expiryDate;
        this.skillsRequired = skillsRequired;
        this.benefits = benefits;
        this.remoteAllowed = remoteAllowed;
    }

    public Long getEmployerId() { return employerId; }
    public void setEmployerId(Long employerId) { this.employerId = employerId; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getRequirements() { return requirements; }
    public void setRequirements(String requirements) { this.requirements = requirements; }

    public String getResponsibilities() { return responsibilities; }
    public void setResponsibilities(String responsibilities) { this.responsibilities = responsibilities; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }

    public String getState() { return state; }
    public void setState(String state) { this.state = state; }

    public String getCountry() { return country; }
    public void setCountry(String country) { this.country = country; }

    public String getJobType() { return jobType; }
    public void setJobType(String jobType) { this.jobType = jobType; }

    public String getExperienceLevel() { return experienceLevel; }
    public void setExperienceLevel(String experienceLevel) { this.experienceLevel = experienceLevel; }

    public BigDecimal getSalaryMin() { return salaryMin; }
    public void setSalaryMin(BigDecimal salaryMin) { this.salaryMin = salaryMin; }

    public BigDecimal getSalaryMax() { return salaryMax; }
    public void setSalaryMax(BigDecimal salaryMax) { this.salaryMax = salaryMax; }

    public String getSalaryCurrency() { return salaryCurrency; }
    public void setSalaryCurrency(String salaryCurrency) { this.salaryCurrency = salaryCurrency; }

    public String getSalaryPeriod() { return salaryPeriod; }
    public void setSalaryPeriod(String salaryPeriod) { this.salaryPeriod = salaryPeriod; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getIndustry() { return industry; }
    public void setIndustry(String industry) { this.industry = industry; }

    public String getCompanyName() { return companyName; }
    public void setCompanyName(String companyName) { this.companyName = companyName; }

    public Integer getNumberOfOpenings() { return numberOfOpenings; }
    public void setNumberOfOpenings(Integer numberOfOpenings) { this.numberOfOpenings = numberOfOpenings; }

    public LocalDate getExpiryDate() { return expiryDate; }
    public void setExpiryDate(LocalDate expiryDate) { this.expiryDate = expiryDate; }

    public String getSkillsRequired() { return skillsRequired; }
    public void setSkillsRequired(String skillsRequired) { this.skillsRequired = skillsRequired; }

    public String getBenefits() { return benefits; }
    public void setBenefits(String benefits) { this.benefits = benefits; }

    public Boolean getRemoteAllowed() { return remoteAllowed; }
    public void setRemoteAllowed(Boolean remoteAllowed) { this.remoteAllowed = remoteAllowed; }
}
