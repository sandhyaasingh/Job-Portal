# ✅ Completion Checklist

Use this checklist to track progress as you work through the remaining steps.

---

## Phase 1: MySQL Authentication Fix 🔴 CRITICAL
**Target Time: 15-30 mins**

- [ ] **Step 1.1**: Attempt MySQL password reset (Option A)
  - [ ] Stop MySQL service: `Stop-Service MySQL95 -Force`
  - [ ] Start MySQL with --skip-grant-tables
  - [ ] Connect with: `.\mysql.exe -u root`
  - [ ] Execute: `FLUSH PRIVILEGES; ALTER USER 'root'@'localhost' IDENTIFIED BY 'root';`
  - [ ] Restart MySQL: `Restart-Service MySQL95`

- [ ] **Step 1.2**: Test MySQL connection
  - [ ] Command: `.\mysql.exe -u root -proot -e "SHOW DATABASES;"`
  - [ ] Should see 7 job_portal_* databases
  - If **SUCCESS**: Continue to Phase 2
  - If **FAILED**: Try Option B below

- [ ] **Step 1.3** (OPTIONAL - If Option A Failed): Create app-specific user (Option B)
  - [ ] Connect: `.\mysql.exe -u root -p` (enter actual password)
  - [ ] Create user: `CREATE USER 'jobportal'@'localhost' IDENTIFIED BY 'jobportal123';`
  - [ ] Grant permissions: `GRANT ALL PRIVILEGES ON job_portal_*.* TO 'jobportal'@'localhost';`
  - [ ] Execute: `FLUSH PRIVILEGES;`
  - [ ] Update application.properties in all 6 services:
    - [ ] auth-service/src/main/resources/application.properties
    - [ ] user-profile-service/src/main/resources/application.properties
    - [ ] job-service/src/main/resources/application.properties
    - [ ] application-service/src/main/resources/application.properties
    - [ ] resume-service/src/main/resources/application.properties
    - [ ] notification-service/src/main/resources/application.properties
  - [ ] Change: `spring.datasource.username=jobportal` and `spring.datasource.password=jobportal123`

- [ ] **Phase 1 Complete**: MySQL is accessible and databases are ready

---

## Phase 2: Service Lombok Fixes 🟠 HIGH
**Target Time: 2-3 hours**

### Service 2.1: User-Profile-Service (30 mins)
- [ ] Navigate: `cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\user-profile-service`
- [ ] Find @Data classes: `grep -r "@Data" src/`
  - [ ] Skill.java
  - [ ] JobSeekerProfile.java
  - [ ] Experience.java
  - [ ] EmployerProfile.java
  - [ ] Education.java
- [ ] For each class:
  - [ ] Remove: `import lombok.Data;`, `@Data`, `@NoArgsConstructor`, `@AllArgsConstructor`
  - [ ] Add: No-arg constructor `public ClassName() {}`
  - [ ] Add: Full constructor with all fields
  - [ ] Add: Getter/setter for each private field
- [ ] Build: `mvn clean package -DskipTests`
- [ ] Verify JAR: `ls target/user-profile-service-1.0-SNAPSHOT.jar`
- [ ] JAR should exist ✅

### Service 2.2: Job-Service (30 mins)
- [ ] Navigate: `cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\job-service`
- [ ] Find @Data classes: `grep -r "@Data" src/`
  - [ ] SavedJob.java
  - [ ] Job.java
  - [ ] JobSearchRequest.java
  - [ ] JobRequest.java
- [ ] For each class: Remove annotations, add constructors and getters/setters
- [ ] Build: `mvn clean package -DskipTests`
- [ ] Verify JAR exists ✅

### Service 2.3: Application-Service (30 mins)
- [ ] Navigate: `cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\application-service`
- [ ] Find @Data classes: `grep -r "@Data" src/`
- [ ] For each class: Remove annotations, add constructors and getters/setters
- [ ] Build: `mvn clean package -DskipTests`
- [ ] Verify JAR exists ✅

### Service 2.4: Resume-Service (30 mins)
- [ ] Navigate: `cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\resume-service`
- [ ] Find @Data classes: `grep -r "@Data" src/`
- [ ] For each class: Remove annotations, add constructors and getters/setters
- [ ] Build: `mvn clean package -DskipTests`
- [ ] Verify JAR exists ✅

### Service 2.5: Notification-Service (20 mins)
- [ ] Navigate: `cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\notification-service`
- [ ] Find @Data classes: `grep -r "@Data" src/`
- [ ] For each class: Remove annotations, add constructors and getters/setters
- [ ] Build: `mvn clean package -DskipTests`
- [ ] Verify JAR exists ✅

- [ ] **Phase 2 Complete**: All 7 services have JARs in target/ directories

---

## Phase 3: Start All Services 🟠 HIGH
**Target Time: 15-20 mins**

### 3.1 Services Already Running
- [ ] Eureka Server (should already be running)
  - Verify: `curl http://localhost:8761` (should return HTML)

- [ ] Frontend (should already be running)
  - Verify: `curl http://localhost:5173` (should return HTML)

### 3.2 Start Remaining Services

Open 6 new PowerShell windows and run these commands:

**Window 1: API Gateway**
```powershell
cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\api-gateway
java -jar target/api-gateway-1.0-SNAPSHOT.jar
```
- [ ] Wait for: `Started ApiGatewayApplication`
- [ ] Port: 8080 ✅

**Window 2: Auth-Service**
```powershell
cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\auth-service
java -jar target/auth-service-1.0-SNAPSHOT.jar
```
- [ ] Wait for: `Started AuthServiceApplication`
- [ ] Wait for: `Registering with Eureka Server`
- [ ] Port: 8081 ✅

**Window 3: User-Profile-Service**
```powershell
cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\user-profile-service
java -jar target/user-profile-service-1.0-SNAPSHOT.jar
```
- [ ] Wait for: `Started UserProfileServiceApplication`
- [ ] Wait for: `Registering with Eureka Server`
- [ ] Port: 8082 ✅

**Window 4: Job-Service**
```powershell
cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\job-service
java -jar target/job-service-1.0-SNAPSHOT.jar
```
- [ ] Wait for: `Started JobServiceApplication`
- [ ] Wait for: `Registering with Eureka Server`
- [ ] Port: 8083 ✅

**Window 5: Application-Service**
```powershell
cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\application-service
java -jar target/application-service-1.0-SNAPSHOT.jar
```
- [ ] Wait for: `Started ApplicationServiceApplication`
- [ ] Wait for: `Registering with Eureka Server`
- [ ] Port: 8084 ✅

**Window 6: Resume-Service**
```powershell
cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\resume-service
java -jar target/resume-service-1.0-SNAPSHOT.jar
```
- [ ] Wait for: `Started ResumeServiceApplication`
- [ ] Wait for: `Registering with Eureka Server`
- [ ] Port: 8085 ✅

**Window 7: Notification-Service**
```powershell
cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\notification-service
java -jar target/notification-service-1.0-SNAPSHOT.jar
```
- [ ] Wait for: `Started NotificationServiceApplication`
- [ ] Wait for: `Registering with Eureka Server`
- [ ] Port: 8087 ✅

### 3.3 Verify All Services Started
- [ ] Open Eureka Dashboard: http://localhost:8761
- [ ] Should show **8 instances UP** in green:
  - [ ] EUREKA-SERVER (1)
  - [ ] API-GATEWAY (1)
  - [ ] AUTH-SERVICE (1)
  - [ ] USER-PROFILE-SERVICE (1)
  - [ ] JOB-SERVICE (1)
  - [ ] APPLICATION-SERVICE (1)
  - [ ] RESUME-SERVICE (1)
  - [ ] NOTIFICATION-SERVICE (1)

- [ ] **Phase 3 Complete**: All services running and registered with Eureka

---

## Phase 4: Integration Testing 🟠 MEDIUM
**Target Time: 30-45 mins**

### 4.1 Frontend Connectivity
- [ ] Open browser: http://localhost:5173
- [ ] Page loads ✅
- [ ] No CORS errors in console ✅
- [ ] Can see login/signup forms ✅

### 4.2 API Gateway Health
- [ ] Command: `curl http://localhost:8080/actuator/health`
- [ ] Response: `{"status":"UP"}` ✅

### 4.3 Signup Test
- [ ] Run this command:
```powershell
curl -X POST http://localhost:8080/api/auth/register `
  -H "Content-Type: application/json" `
  -d '{
    "email": "test@example.com",
    "password": "Test123!",
    "firstName": "Test",
    "lastName": "User",
    "role": "JOB_SEEKER"
  }' -UseBasicParsing
```
- [ ] Response includes "accessToken" ✅
- [ ] Response includes "test@example.com" ✅
- [ ] No error messages ✅

### 4.4 Database Verification
- [ ] Connect to MySQL: `.\mysql.exe -u root -proot`
- [ ] Command: `SELECT * FROM job_portal_auth.users;`
- [ ] Should see the test user created ✅

### 4.5 Service-to-Service Communication
- [ ] Frontend can fetch user profile (if profile service is connected) ✅
- [ ] All services showing "UP" in Eureka ✅

### 4.6 Optional: Login Test
- [ ] Use the token from signup, test login endpoint
- [ ] Token should be validated successfully ✅

- [ ] **Phase 4 Complete**: End-to-end system working

---

## 🎯 Final Verification

### All Services Running ✅
- [ ] Eureka Server (8761)
- [ ] API Gateway (8080)
- [ ] Auth Service (8081)
- [ ] User-Profile Service (8082)
- [ ] Job Service (8083)
- [ ] Application Service (8084)
- [ ] Resume Service (8085)
- [ ] Notification Service (8087)

### All Services Registered ✅
- [ ] Visit http://localhost:8761
- [ ] All 8 services show as "UP"
- [ ] No services showing "DOWN"

### Frontend Working ✅
- [ ] Frontend accessible at http://localhost:5173
- [ ] No console errors
- [ ] Can interact with forms

### API Working ✅
- [ ] Signup endpoint returns JWT token
- [ ] User data persisted in database
- [ ] Eureka dashboard updates in real-time

### Databases Populated ✅
- [ ] job_portal_auth has users table with data
- [ ] Other job_portal_* databases have tables created

---

## 📊 Progress Summary

| Phase | Status | Time | Est. Total |
|-------|--------|------|-----------|
| Phase 1: MySQL Fix | ⏳ In Progress | 15-30 min | 15-30 min |
| Phase 2: Service Fixes | ⏳ Pending | 2-3 hours | 2.5-3.5 hours |
| Phase 3: Start Services | ⏳ Pending | 15-20 min | 2.7-3.7 hours |
| Phase 4: Testing | ⏳ Pending | 30-45 min | 3-4.25 hours |

**Total Estimated Time**: 3-4.25 hours

---

## 🚀 Ready to Start?

1. **First**: Resolve MySQL password issue (15-30 mins)
2. **Second**: Check this checklist after each phase
3. **Third**: Celebrate when all checkboxes are ✅

---

## 💡 Quick Tips

- Keep all service windows open so you can see logs
- Use `curl` command to test endpoints without browser
- Check Eureka dashboard frequently to verify service health
- If a service fails to start, check its log output in the PowerShell window
- All ports should be accessible: 5173, 8080-8087, 8761

---

**Status**: Ready for Phase 1  
**Next Step**: Fix MySQL password using Step 1 in START_HERE.md  
**Confidence**: Very High - Auth-service proven working as template  

✅ **YOU GOT THIS!**
