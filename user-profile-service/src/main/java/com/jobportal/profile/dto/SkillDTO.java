package com.jobportal.profile.dto;

public class SkillDTO {
    private Long id;
    private String name;
    private String proficiencyLevel;
    private Integer yearsOfExperience;

    public SkillDTO() {}

    public SkillDTO(Long id, String name, String proficiencyLevel, Integer yearsOfExperience) {
        this.id = id;
        this.name = name;
        this.proficiencyLevel = proficiencyLevel;
        this.yearsOfExperience = yearsOfExperience;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getProficiencyLevel() { return proficiencyLevel; }
    public void setProficiencyLevel(String proficiencyLevel) { this.proficiencyLevel = proficiencyLevel; }

    public Integer getYearsOfExperience() { return yearsOfExperience; }
    public void setYearsOfExperience(Integer yearsOfExperience) { this.yearsOfExperience = yearsOfExperience; }
}
