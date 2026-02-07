# Service-by-Service Fix Guide

## Overview

| Service | Port | Status | Lombok Classes | Action Needed | Est. Time |
|---------|------|--------|-----------------|--------------|-----------|
| **eureka-server** | 8761 | ✅ Running | 0 | None | N/A |
| **api-gateway** | 8080 | ✅ Built | 0 | Start only | 1 min |
| **auth-service** | 8081 | ✅ Fixed | 0 | Start only | 1 min |
| **user-profile-service** | 8082 | 📝 Pending | 5 | Remove @Data from 5 classes | 30-45 min |
| **job-service** | 8083 | 📝 Pending | 4 | Remove @Data from 4 classes | 30 min |
| **application-service** | 8084 | 📝 Pending | 3+ | Remove @Data annotations | 30 min |
| **resume-service** | 8085 | 📝 Pending | 3+ | Remove @Data annotations | 30 min |
| **notification-service** | 8087 | 📝 Pending | 2+ | Remove @Data annotations | 20 min |

**Total Time for Pending**: 2.5-3 hours

---

## 1️⃣ Eureka Server (Port 8761)

### Status: ✅ COMPLETE - Already Running

```powershell
# No action needed - already running
# Verify with: curl http://localhost:8761
```

### Files Modified: None (no Lombok)

---

## 2️⃣ API Gateway (Port 8080)

### Status: ✅ COMPLETE - JAR Built, Ready to Start

```powershell
# Navigate to service
cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\api-gateway

# Start service
java -jar target/api-gateway-1.0-SNAPSHOT.jar
```

### Configuration Files
- ✅ pom.xml - No Lombok (no changes needed)
- ✅ application.yml - Routes to all services configured

### Endpoints After Starting
- GET `http://localhost:8080/actuator/health` - Check if running
- GET `http://localhost:8080/actuator/gateway/routes` - View all routes

---

## 3️⃣ Auth Service (Port 8081)

### Status: ✅ COMPLETE - JAR Built, Lombok Removed

```powershell
# Navigate to service
cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\auth-service

# Start service (after MySQL auth fixed)
java -jar target/auth-service-1.0-SNAPSHOT.jar
```

### Files Modified ✅
- ✅ `pom.xml` - Removed Lombok dependency
- ✅ `src/main/java/com/jobportal/auth/entity/User.java`
  - Removed: @Data, @NoArgsConstructor, @AllArgsConstructor
  - Added: 2 constructors, 10 getter/setter pairs
- ✅ `src/main/java/com/jobportal/auth/dto/RegisterRequest.java`
  - Removed: @Data, @NoArgsConstructor
  - Added: Constructor, getters/setters for 5 fields
- ✅ `src/main/java/com/jobportal/auth/dto/LoginRequest.java`
  - Removed: @Data, @NoArgsConstructor
  - Added: Constructor, getters/setters for 2 fields
- ✅ `src/main/java/com/jobportal/auth/dto/AuthResponse.java`
  - Removed: @Data, @NoArgsConstructor
  - Added: 2 constructors, getters/setters for all fields

### Database
- Database: `job_portal_auth`
- Tables: Auto-created by Hibernate (users table)

### Health Check
```bash
curl http://localhost:8081/actuator/health
```

---

## 4️⃣ User Profile Service (Port 8082)

### Status: 📝 PENDING - Needs Lombok Fixes

### Classes with @Data Annotations (5 total)

**Location**: `user-profile-service/src/main/java/com/jobportal/profiles/entity/`

1. **Skill.java** - @Data annotation
2. **JobSeekerProfile.java** - @Data annotation  
3. **Experience.java** - @Data annotation
4. **EmployerProfile.java** - @Data annotation
5. **Education.java** - @Data annotation

### Step-by-Step Fix

**Step 1: Locate Files**
```powershell
cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\user-profile-service
grep -r "@Data" src/
# Output shows above 5 classes
```

**Step 2: For Each File - Remove @Data and Add Getters**

Example fix for `Skill.java`:

**Before:**
```java
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "skills")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Skill {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long skillId;
    
    @Column(nullable = false)
    private String skillName;
    
    @Column(nullable = false)
    private Integer proficiency;
    
    @ManyToOne
    @JoinColumn(name = "seeker_id")
    private JobSeekerProfile jobSeekerProfile;
}
```

**After:**
```java
@Entity
@Table(name = "skills")
public class Skill {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long skillId;
    
    @Column(nullable = false)
    private String skillName;
    
    @Column(nullable = false)
    private Integer proficiency;
    
    @ManyToOne
    @JoinColumn(name = "seeker_id")
    private JobSeekerProfile jobSeekerProfile;
    
    // Constructors
    public Skill() {}
    
    public Skill(Long skillId, String skillName, Integer proficiency, JobSeekerProfile jobSeekerProfile) {
        this.skillId = skillId;
        this.skillName = skillName;
        this.proficiency = proficiency;
        this.jobSeekerProfile = jobSeekerProfile;
    }
    
    // Getters & Setters
    public Long getSkillId() { return skillId; }
    public void setSkillId(Long skillId) { this.skillId = skillId; }
    
    public String getSkillName() { return skillName; }
    public void setSkillName(String skillName) { this.skillName = skillName; }
    
    public Integer getProficiency() { return proficiency; }
    public void setProficiency(Integer proficiency) { this.proficiency = proficiency; }
    
    public JobSeekerProfile getJobSeekerProfile() { return jobSeekerProfile; }
    public void setJobSeekerProfile(JobSeekerProfile jobSeekerProfile) { this.jobSeekerProfile = jobSeekerProfile; }
}
```

**Step 3: Repeat for All 5 Classes**

Apply same pattern to:
- JobSeekerProfile.java
- Experience.java
- EmployerProfile.java
- Education.java

**Step 4: Build**
```powershell
mvn clean package -DskipTests
```

**Step 5: Verify**
```powershell
ls target/user-profile-service-1.0-SNAPSHOT.jar
# Should exist
```

### Database
- Database: `job_portal_profiles`
- Tables: Auto-created by Hibernate

### Start Command (After Building)
```powershell
java -jar target/user-profile-service-1.0-SNAPSHOT.jar
```

---

## 5️⃣ Job Service (Port 8083)

### Status: 📝 PENDING - Needs Lombok Fixes

### Classes with @Data Annotations (4 total)

**Location**: `job-service/src/main/java/com/jobportal/jobs/entity/`

1. **SavedJob.java** - @Data annotation
2. **Job.java** - @Data annotation
3. **JobSearchRequest.java** - @Data annotation (might be in dto/)
4. **JobRequest.java** - @Data annotation (might be in dto/)

### Step-by-Step Fix

**Step 1: Find Files**
```powershell
cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\job-service
grep -r "@Data" src/
# Shows which 4 classes have @Data
```

**Step 2: For Each Class**

Remove:
```java
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
```

Add:
```java
// No-arg constructor
public ClassName() {}

// Full constructor
public ClassName(/* all fields */) {
    // Initialize fields
}

// Getter/setter for each field
public Type getField() { return field; }
public void setField(Type field) { this.field = field; }
```

**Step 3: Build**
```powershell
mvn clean package -DskipTests
```

**Step 4: Verify**
```powershell
ls target/job-service-1.0-SNAPSHOT.jar
```

### Database
- Database: `job_portal_jobs`
- Tables: Auto-created by Hibernate

### Start Command (After Building)
```powershell
java -jar target/job-service-1.0-SNAPSHOT.jar
```

---

## 6️⃣ Application Service (Port 8084)

### Status: 📝 PENDING - Needs Lombok Fixes

### Classes with @Data Annotations (3+ total)

**Location**: `application-service/src/main/java/com/jobportal/applications/entity/`

### Step-by-Step Fix

**Step 1: Find Files**
```powershell
cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\application-service
grep -r "@Data\|@NoArgsConstructor\|@AllArgsConstructor" src/
```

**Step 2: Apply Fix Pattern**

For each class found:
1. Remove Lombok imports
2. Remove @Data, @NoArgsConstructor, @AllArgsConstructor
3. Add constructors and getter/setter methods
4. Keep @Entity, @Table, @Column annotations

**Step 3: Build**
```powershell
mvn clean package -DskipTests
```

**Step 4: Verify**
```powershell
ls target/application-service-1.0-SNAPSHOT.jar
```

### Database
- Database: `job_portal_applications`

### Start Command (After Building)
```powershell
java -jar target/application-service-1.0-SNAPSHOT.jar
```

---

## 7️⃣ Resume Service (Port 8085)

### Status: 📝 PENDING - Needs Lombok Fixes

### Classes with @Data Annotations (3+ total)

**Location**: `resume-service/src/main/java/com/jobportal/resume/entity/`

### Step-by-Step Fix

**Step 1: Find Files**
```powershell
cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\resume-service
grep -r "@Data\|@NoArgsConstructor\|@AllArgsConstructor" src/
```

**Step 2: Apply Fix Pattern**

Same as Application Service above

**Step 3: Build**
```powershell
mvn clean package -DskipTests
```

**Step 4: Verify**
```powershell
ls target/resume-service-1.0-SNAPSHOT.jar
```

### Database
- Database: `job_portal_resumes`

### Start Command (After Building)
```powershell
java -jar target/resume-service-1.0-SNAPSHOT.jar
```

---

## 8️⃣ Notification Service (Port 8087)

### Status: 📝 PENDING - Needs Lombok Fixes

### Classes with @Data Annotations (2+ total)

**Location**: `notification-service/src/main/java/com/jobportal/notification/entity/`

### Step-by-Step Fix

**Step 1: Find Files**
```powershell
cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\notification-service
grep -r "@Data\|@NoArgsConstructor\|@AllArgsConstructor" src/
```

**Step 2: Apply Fix Pattern**

Same as Application Service above

**Step 3: Build**
```powershell
mvn clean package -DskipTests
```

**Step 4: Verify**
```powershell
ls target/notification-service-1.0-SNAPSHOT.jar
```

### Database
- Database: `job_portal_notifications`

### Start Command (After Building)
```powershell
java -jar target/notification-service-1.0-SNAPSHOT.jar
```

---

## 🎯 Completion Checklist

### Before Starting Services

- [ ] MySQL password issue resolved
- [ ] User-Profile-Service: All 5 @Data classes fixed, JAR built
- [ ] Job-Service: All 4 @Data classes fixed, JAR built
- [ ] Application-Service: All @Data classes fixed, JAR built
- [ ] Resume-Service: All @Data classes fixed, JAR built
- [ ] Notification-Service: All @Data classes fixed, JAR built
- [ ] Auth-Service: Already working (verified earlier)
- [ ] API-Gateway: Ready to start

### Starting Services

```powershell
# Terminal 1 (Eureka - already running)
# Terminal 2
cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\api-gateway
java -jar target/api-gateway-1.0-SNAPSHOT.jar

# Terminal 3
cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\auth-service
java -jar target/auth-service-1.0-SNAPSHOT.jar

# Terminal 4
cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\user-profile-service
java -jar target/user-profile-service-1.0-SNAPSHOT.jar

# Terminal 5
cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\job-service
java -jar target/job-service-1.0-SNAPSHOT.jar

# Terminal 6
cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\application-service
java -jar target/application-service-1.0-SNAPSHOT.jar

# Terminal 7
cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\resume-service
java -jar target/resume-service-1.0-SNAPSHOT.jar

# Terminal 8
cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\notification-service
java -jar target/notification-service-1.0-SNAPSHOT.jar
```

### After All Services Start

- [ ] Visit http://localhost:8761 - See all 8 services as "UP"
- [ ] All services show "Registering with Eureka Server" in their logs
- [ ] Frontend loads at http://localhost:5173
- [ ] API Gateway responds at http://localhost:8080/actuator/health

---

## 📊 Estimated Time per Service

| Service | Class Count | Fix Time | Build Time | Total |
|---------|------------|----------|-----------|-------|
| Eureka | 0 | - | - | ✅ Done |
| API Gateway | 0 | - | - | ✅ Done |
| Auth | 4 | - | - | ✅ Done |
| User-Profile | 5 | 30 min | 5 min | 35 min |
| Job | 4 | 25 min | 5 min | 30 min |
| Application | 3+ | 20 min | 5 min | 25 min |
| Resume | 3+ | 20 min | 5 min | 25 min |
| Notification | 2+ | 15 min | 5 min | 20 min |

**Total Pending**: 2.5-3 hours

---

## 💾 Template Code for Manual Fixes

### Entity Class Template

```java
@Entity
@Table(name = "entity_table_name")
public class EntityName {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String field1;
    
    private String field2;
    
    // Constructors
    public EntityName() {}
    
    public EntityName(Long id, String field1, String field2) {
        this.id = id;
        this.field1 = field1;
        this.field2 = field2;
    }
    
    // Getters & Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getField1() { return field1; }
    public void setField1(String field1) { this.field1 = field1; }
    
    public String getField2() { return field2; }
    public void setField2(String field2) { this.field2 = field2; }
    
    @Override
    public String toString() {
        return "EntityName{" +
                "id=" + id +
                ", field1='" + field1 + '\'' +
                ", field2='" + field2 + '\'' +
                '}';
    }
}
```

### DTO Class Template

```java
public class DTOName {
    private String field1;
    private String field2;
    
    // Constructors
    public DTOName() {}
    
    public DTOName(String field1, String field2) {
        this.field1 = field1;
        this.field2 = field2;
    }
    
    // Getters & Setters
    public String getField1() { return field1; }
    public void setField1(String field1) { this.field1 = field1; }
    
    public String getField2() { return field2; }
    public void setField2(String field2) { this.field2 = field2; }
}
```

---

**Last Updated**: Feb 6, 2026  
**Status**: 3 services complete, 5 pending  
**Next Step**: Start with user-profile-service (5 classes to fix)
