# Troubleshooting Guide - Job Portal Setup

## Problem: MySQL "Access Denied for user 'root'"

### Symptoms
```
ERROR: Access denied for user 'root'@'localhost' (using password: YES)
com.mysql.cj.exceptions.UnableToLoadAuthentication...
Hibernate SessionFactory build failed
```

### Root Causes & Solutions

#### Solution 1: Reset MySQL Root Password (Windows)

**Step 1: Stop MySQL Service**
```powershell
Stop-Service MySQL95 -Force
```

**Step 2: Start with `--skip-grant-tables`**
```powershell
$mysqlPath = "C:\Program Files\MySQL\MySQL Server 9.5\bin\mysqld.exe"
& $mysqlPath --skip-grant-tables --shared-memory
# Or: net start MySQL95 (if configuration supports it)
```

**Step 3: Connect Without Password**
```powershell
cd "C:\Program Files\MySQL\MySQL Server 9.5\bin\"
.\mysql.exe -u root
```

**Step 4: Reset Password**
```sql
FLUSH PRIVILEGES;
ALTER USER 'root'@'localhost' IDENTIFIED BY 'root';
EXIT;
```

**Step 5: Restart MySQL Normally**
```powershell
Restart-Service MySQL95
```

**Step 6: Test Connection**
```powershell
.\mysql.exe -u root -proot -e "SELECT 'Connected!'"
```

---

#### Solution 2: Create New Application User (Recommended)

**Step 1: Login with Known Credentials**
```powershell
cd "C:\Program Files\MySQL\MySQL Server 9.5\bin\"
.\mysql.exe -u root -p  # Enter root password when prompted
```

**Step 2: Create Application User**
```sql
CREATE USER 'jobportal'@'localhost' IDENTIFIED BY 'jobportal123';
GRANT ALL PRIVILEGES ON job_portal_*.* TO 'jobportal'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

**Step 3: Update Application Properties**

File: `auth-service/src/main/resources/application.properties`
```properties
spring.datasource.username=jobportal
spring.datasource.password=jobportal123
```

Repeat for all services.

**Step 4: Rebuild & Test**
```powershell
cd auth-service
mvn clean package -DskipTests
java -jar target/auth-service-1.0-SNAPSHOT.jar
```

---

#### Solution 3: Use Docker MySQL (Clean Start)

```powershell
# Install Docker if not already
# Start fresh MySQL instance
docker run -d `
  --name job-portal-mysql `
  -p 3306:3306 `
  -e MYSQL_ROOT_PASSWORD=root `
  mysql:9.5 `
  --default-authentication-plugin=mysql_native_password

# Wait 10 seconds for startup
Start-Sleep -Seconds 10

# Create databases
docker exec job-portal-mysql mysql -uroot -proot -e "
CREATE DATABASE IF NOT EXISTS job_portal_auth;
CREATE DATABASE IF NOT EXISTS job_portal_profiles;
CREATE DATABASE IF NOT EXISTS job_portal_jobs;
CREATE DATABASE IF NOT EXISTS job_portal_applications;
CREATE DATABASE IF NOT EXISTS job_portal_resumes;
CREATE DATABASE IF NOT EXISTS job_portal_notifications;
CREATE DATABASE IF NOT EXISTS job_portal_admin;
"
```

Update `application.properties`:
```properties
spring.datasource.username=root
spring.datasource.password=root
spring.datasource.url=jdbc:mysql://localhost:3306/job_portal_auth?createDatabaseIfNotExist=true
```

---

## Problem: "package lombok does not exist" / "cannot find symbol"

### Symptoms
```
ERROR: /src/main/java/User.java: package lombok does not exist
ERROR: cannot find symbol: symbol = class Data
ERROR: cannot find symbol: method getEmail()
```

### Solution: Apply Lombok Fix

**Step 1: Identify Affected Class**
```bash
grep -r "@Data\|@NoArgsConstructor\|@AllArgsConstructor" src/
```

**Step 2: Remove Lombok Annotations**
From:
```java
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class MyEntity {
    private Long id;
    private String name;
}
```

To:
```java
@Entity
public class MyEntity {
    private Long id;
    private String name;
    
    // Constructors
    public MyEntity() {}
    public MyEntity(Long id, String name) {
        this.id = id;
        this.name = name;
    }
    
    // Getters/Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
}
```

**Step 3: Rebuild**
```bash
mvn clean compile
```

---

## Problem: Maven Build Fails with "ExceptionInInitializerError"

### Symptoms
```
ERROR: java.lang.ExceptionInInitializerError
ERROR: java.lang.NoSuchFieldException: com.sun.tools.javac.code.TypeTag :: UNKNOWN
```

### Cause
Java 25's javac compiler doesn't support Lombok 1.18.x's annotation processor.

### Solution: See "Lombok + Java 25 Incompatibility" Section

---

## Problem: Service Won't Start - Port Already in Use

### Symptoms
```
ERROR: Address already in use: bind
ERROR: Failed to bind to port 8081
```

### Solutions

**Option 1: Kill Process Using Port**
```powershell
# Find process on port 8081
Get-Process | Where-Object {$_.Handles -like "*8081*"}

# Or use netstat
netstat -ano | findstr :8081

# Kill by PID
Stop-Process -Id <PID> -Force
```

**Option 2: Use Different Port**
Update `application.properties`:
```properties
server.port=8081  # Change to 8082, 8083, etc.
```

**Option 3: Check Eureka**
Make sure Eureka isn't already running on port 8761:
```powershell
Get-NetTCPConnection -LocalPort 8761 -ErrorAction SilentlyContinue | 
  Select-Object OwningProcess
```

---

## Problem: Services Not Registering with Eureka

### Symptoms
- Eureka dashboard shows no services
- Check `http://localhost:8761` - empty list
- Service logs show no registration attempts

### Solutions

**Step 1: Verify Eureka is Running**
```bash
curl http://localhost:8761
# Should return HTML dashboard
```

**Step 2: Check Service Configuration**

File: `<service>/src/main/resources/application.yml`
```yaml
eureka:
  client:
    serviceUrl:
      defaultZone: http://localhost:8761/eureka/  # Must be correct
  instance:
    preferIpAddress: true
    instance-id: ${spring.application.name}:${spring.instance.id:${random.value}}
```

**Step 3: Check Service Logs**
```bash
java -jar service.jar 2>&1 | grep -i "registr\|eureka"
# Should show "Registering with Eureka Server"
```

**Step 4: Verify Network**
```powershell
# Test connection from service to Eureka
curl http://localhost:8761/eureka/apps/EUREKA-SERVER
# Should return service info XML
```

---

## Problem: Database Migrations Not Running

### Symptoms
```
ERROR: Table 'job_portal_auth.users' doesn't exist
ERROR: Unable to execute DDL
```

### Solutions

**Step 1: Check DDL Configuration**

File: `application.properties`
```properties
spring.jpa.hibernate.ddl-auto=update  # Should be 'update', 'create', or 'create-drop'
spring.jpa.show-sql=true  # Set to true to see SQL
```

**Step 2: Manually Create Tables**

For testing, manually create tables in MySQL:
```sql
USE job_portal_auth;

CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    firstName VARCHAR(50) NOT NULL,
    lastName VARCHAR(50) NOT NULL,
    role VARCHAR(20) NOT NULL,
    status VARCHAR(20) DEFAULT 'ACTIVE',
    profile_image_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

**Step 3: Set DDL-AUTO to 'validate'**
```properties
spring.jpa.hibernate.ddl-auto=validate  # Don't auto-create, just validate
```

---

## Problem: Frontend Can't Connect to Backend

### Symptoms
```
CORS error in browser console
OPTIONS http://localhost:8080/api/auth/... 404
Network error, no response
```

### Solutions

**Step 1: Verify API Gateway is Running**
```powershell
curl http://localhost:8080
# Should return gateway response or health check
```

**Step 2: Check CORS Configuration**

File: `api-gateway/src/main/resources/application.yml`
```yaml
spring:
  cloud:
    gateway:
      globalcors:
        corsConfigurations:
          '[/**]':
            allowedOrigins:
              - "http://localhost:*"
              - "http://127.0.0.1:*"
            allowedMethods: "*"
            allowedHeaders: "*"
```

**Step 3: Verify Routes**
```bash
curl http://localhost:8080/actuator/gateway/routes
# Should show routes for all services
```

**Step 4: Test Direct Service Connection**
```bash
# Bypass gateway
curl -X POST http://localhost:8081/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"test1234","firstName":"Test","lastName":"User","role":"JOB_SEEKER"}'
```

---

## Problem: JWT Token Not Returned

### Symptoms
- Login request succeeds but no token
- AuthResponse has null accessToken
- Frontend can't save/send token

### Solutions

**Step 1: Verify JWT Configuration**

File: `auth-service/application.properties`
```properties
jwt.secret=jobPortalSecretKeyForJWTTokenGenerationAndValidation2026ThisIsAVeryLongSecretKey
jwt.expiration=3600000
jwt.refresh-expiration=86400000
```

**Step 2: Check Auth Service Logs**
```bash
java -jar auth-service.jar 2>&1 | grep -i "jwt\|token"
```

**Step 3: Manually Test Token Generation**
```bash
curl -X POST http://localhost:8081/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"existing@user.com","password":"password123"}' \
  -v
# Check response headers and body for token
```

---

## Problem: Services Timeout Connecting to Each Other

### Symptoms
```
ERROR: Failed to connect to user-profile-service
ERROR: Connection timeout to http://user-profile-service:8082
```

### Solutions

**Step 1: Verify All Services Running**
```powershell
netstat -ano | findstr :808   # Shows all 8080+ ports
Get-NetTCPConnection -LocalPort 8081,8082,8083,8084,8085,8087 -ErrorAction SilentlyContinue
```

**Step 2: Check Eureka Service Names**

Services must be registered with correct names for Feign/Ribbon to find them:
```yaml
spring:
  application:
    name: user-profile-service  # Must match exactly in routes
```

**Step 3: Test Service-to-Service Communication**
```bash
# From auth-service, call user-profile
curl http://localhost:8081/api/auth/user-details  # If this calls profile-service
```

**Step 4: Disable Ribbon Caching**
```properties
ribbon.restclient.enabled=true
ribbon.NFLoadBalancerClassName=com.netflix.loadbalancer.RandomServerListFilter
```

---

## Quick Diagnostics Commands

### Check All Ports
```powershell
netstat -ano | findstr ESTABLISHED | findstr :8
```

### Check Java Processes
```powershell
Get-Process java | Select-Object Id, ProcessName, @{Label="Memory(MB)";Expression={[math]::Round($_.WorkingSet/1MB,0)}}
```

### Check MySQL
```powershell
Get-Service MySQL95 | Select-Object Name, Status
```

### View Latest Errors
```bash
# In service terminal, search for ERROR
java -jar service.jar 2>&1 | grep "ERROR\|Exception"
```

### Test Connectivity
```powershell
# Test Eureka
curl http://localhost:8761/actuator/health

# Test API Gateway
curl http://localhost:8080/actuator/health

# Test Auth Service
curl http://localhost:8081/actuator/health
```

---

## When All Else Fails

### Option 1: Start Fresh
```bash
# Stop all services
taskkill /F /IM java.exe

# Clean build
for each service:
  mvn clean package -DskipTests

# Restart
```

### Option 2: Reset Databases
```powershell
# Drop and recreate all databases
$mysqlPath = "C:\Program Files\MySQL\MySQL Server 9.5\bin\mysql.exe"

& $mysqlPath -u root -proot -e "
DROP DATABASE job_portal_auth;
DROP DATABASE job_portal_profiles;
DROP DATABASE job_portal_jobs;
DROP DATABASE job_portal_applications;
DROP DATABASE job_portal_resumes;
DROP DATABASE job_portal_notifications;
DROP DATABASE job_portal_admin;

CREATE DATABASE job_portal_auth;
CREATE DATABASE job_portal_profiles;
CREATE DATABASE job_portal_jobs;
CREATE DATABASE job_portal_applications;
CREATE DATABASE job_portal_resumes;
CREATE DATABASE job_portal_notifications;
CREATE DATABASE job_portal_admin;
"
```

### Option 3: Docker Nuclear Option
```bash
# Kill everything
docker-compose down -v
docker system prune -a

# Start fresh
docker-compose up -d
```

---

## Success Indicators ✅

When everything is working, you should see:

✅ **Eureka Dashboard**: http://localhost:8761
- All services listed as "UP" in green
- Instance count > 0

✅ **API Gateway**: http://localhost:8080/actuator/health
- Response: `{"status":"UP"}`

✅ **Frontend**: http://localhost:5173
- Page loads without CORS errors
- Can type in login form

✅ **Signup Flow**:
1. Fill form with credentials
2. Click submit
3. 200 OK response
4. JWT token received
5. Redirected to dashboard
6. No console errors

---

**Last Updated**: Feb 6, 2026  
**For Issues**: Check relevant docs in project root
