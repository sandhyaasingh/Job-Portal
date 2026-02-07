package com.jobportal.profile.dto;

public class EmployerProfileRequest {
    private Long userId;
    private String companyName;
    private String companyDescription;
    private String industry;
    private String location;
    private String city;
    private String state;
    private String country;
    private String website;
    private String companySize;
    private Integer foundedYear;
    private String contactEmail;
    private String contactPhone;

    public EmployerProfileRequest() {}

    public EmployerProfileRequest(Long userId, String companyName, String companyDescription, String industry, String location, String city, String state, String country, String website, String companySize, Integer foundedYear, String contactEmail, String contactPhone) {
        this.userId = userId;
        this.companyName = companyName;
        this.companyDescription = companyDescription;
        this.industry = industry;
        this.location = location;
        this.city = city;
        this.state = state;
        this.country = country;
        this.website = website;
        this.companySize = companySize;
        this.foundedYear = foundedYear;
        this.contactEmail = contactEmail;
        this.contactPhone = contactPhone;
    }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public String getCompanyName() { return companyName; }
    public void setCompanyName(String companyName) { this.companyName = companyName; }

    public String getCompanyDescription() { return companyDescription; }
    public void setCompanyDescription(String companyDescription) { this.companyDescription = companyDescription; }

    public String getIndustry() { return industry; }
    public void setIndustry(String industry) { this.industry = industry; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }

    public String getState() { return state; }
    public void setState(String state) { this.state = state; }

    public String getCountry() { return country; }
    public void setCountry(String country) { this.country = country; }

    public String getWebsite() { return website; }
    public void setWebsite(String website) { this.website = website; }

    public String getCompanySize() { return companySize; }
    public void setCompanySize(String companySize) { this.companySize = companySize; }

    public Integer getFoundedYear() { return foundedYear; }
    public void setFoundedYear(Integer foundedYear) { this.foundedYear = foundedYear; }

    public String getContactEmail() { return contactEmail; }
    public void setContactEmail(String contactEmail) { this.contactEmail = contactEmail; }

    public String getContactPhone() { return contactPhone; }
    public void setContactPhone(String contactPhone) { this.contactPhone = contactPhone; }
}
