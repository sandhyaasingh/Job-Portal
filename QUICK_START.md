# Quick Start Reference Card

## 📋 What You Need to Know

### Current Status
- ✅ Frontend (React): Running on port 5173
- ✅ Eureka Server: Running on port 8761 
- ✅ API Gateway: Built, ready to start (port 8080)
- ✅ Auth-Service: Built, ready to start (port 8081)
- ⏳ 5 other services: Need Lombok fixes then can start
- 🔴 BLOCKER: MySQL root password issue

---

## 🚀 To Continue From Here

### Step 1: Fix MySQL (15-30 mins)

**Option A - Reset root password:**
```powershell
# Stop MySQL
Stop-Service MySQL95 -Force

# Start with skip-grant-tables (in separate PowerShell)
$mysqlPath = "C:\Program Files\MySQL\MySQL Server 9.5\bin\mysqld.exe"
& $mysqlPath --skip-grant-tables --shared-memory
```

**Then in another PowerShell:**
```powershell
cd "C:\Program Files\MySQL\MySQL Server 9.5\bin\"
.\mysql.exe -u root
```

**In MySQL prompt:**
```sql
FLUSH PRIVILEGES;
ALTER USER 'root'@'localhost' IDENTIFIED BY 'root';
EXIT;
```

**Restart MySQL:**
```powershell
Restart-Service MySQL95
```

---

**Option B - Create new app user (Recommended):**
```powershell
cd "C:\Program Files\MySQL\MySQL Server 9.5\bin\"
.\mysql.exe -u root -p  # Enter your actual root password here
```

**In MySQL prompt:**
```sql
CREATE USER 'jobportal'@'localhost' IDENTIFIED BY 'jobportal123';
GRANT ALL PRIVILEGES ON job_portal_*.* TO 'jobportal'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

**Then update all service application.properties files:**
```properties
spring.datasource.username=jobportal
spring.datasource.password=jobportal123
```

### Step 2: Test Auth-Service (5 mins)

```powershell
cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\auth-service
java -jar target/auth-service-1.0-SNAPSHOT.jar
```

✅ Should see: `Started AuthServiceApplication`  
❌ If still auth error: MySQL credentials still wrong

---

### Step 3: Fix Remaining 5 Services (2-3 hrs)

For each service (user-profile, job, application, resume, notification):

**Find Lombok annotations:**
```powershell
cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\user-profile-service
grep -r "@Data" src/
```

**Remove annotations and add manual getters/setters** (see BACKEND_BUILD_STATUS.md for templates)

**Build:**
```powershell
mvn clean package -DskipTests
```

**Verify JAR created:**
```powershell
ls target/*.jar
```

---

### Step 4: Start All Services

**Open separate PowerShell windows for each:**

```powershell
# Window 1 - Eureka (already running)
java -jar C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\eureka-server\target\eureka-server-1.0-SNAPSHOT.jar

# Window 2 - API Gateway
cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\api-gateway
java -jar target/api-gateway-1.0-SNAPSHOT.jar

# Window 3 - Auth Service
cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\auth-service
java -jar target/auth-service-1.0-SNAPSHOT.jar

# Window 4 - User Profile Service
cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\user-profile-service
java -jar target/user-profile-service-1.0-SNAPSHOT.jar

# Window 5 - Job Service
cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\job-service
java -jar target/job-service-1.0-SNAPSHOT.jar

# And so on...
```

---

### Step 5: Verify Everything Works

**Check Eureka Dashboard:**
- Open: http://localhost:8761
- Should see 7 services in green "UP" status

**Check Frontend:**
- Open: http://localhost:5173
- Should load without errors

**Test Signup:**
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Test123!","firstName":"Test","lastName":"User","role":"JOB_SEEKER"}'
```

✅ Should return JWT token

---

## 🗂️ Important Files

| File | Purpose |
|------|---------|
| `LOMBOK_JAVA25_FIX_STATUS.md` | Detailed explanation of Lombok problem |
| `BACKEND_BUILD_STATUS.md` | Service build status & fix instructions |
| `FINAL_STATUS_REPORT.md` | Complete system architecture & checklist |
| `TROUBLESHOOTING.md` | Detailed troubleshooting guide |

---

## 📍 Service Ports

| Service | Port | Status |
|---------|------|--------|
| Frontend (React) | 5173 | ✅ Running |
| API Gateway | 8080 | ⏳ Ready |
| Eureka Server | 8761 | ✅ Running |
| Auth Service | 8081 | ⏳ Ready |
| User Profile | 8082 | ⏳ Ready |
| Job Service | 8083 | ⏳ Ready |
| Application Service | 8084 | ⏳ Ready |
| Resume Service | 8085 | ⏳ Ready |
| Notification Service | 8087 | ⏳ Ready |

---

## 🔑 Key Commands

```powershell
# Build a service
mvn clean package -DskipTests

# Start a service
java -jar target/<service>-1.0-SNAPSHOT.jar

# Check if MySQL is running
Get-Service MySQL95

# Test database connection
cd "C:\Program Files\MySQL\MySQL Server 9.5\bin\"
.\mysql.exe -u root -proot -e "SELECT 1;"

# Kill all Java processes
taskkill /F /IM java.exe

# Check which service is using a port
netstat -ano | findstr :8081
```

---

## ⚠️ Common Issues

| Problem | Solution |
|---------|----------|
| "Access denied for user 'root'" | Use Option B above (create new user) |
| "Cannot find symbol: method getEmail()" | Remove @Data annotations, add manual getters |
| "Port already in use" | Kill previous process: `taskkill /PID <PID> /F` |
| "Service not registering with Eureka" | Restart service, check Eureka dashboard |
| "CORS error in browser" | API Gateway is not running |

---

## 📊 Estimated Timeline

- **Step 1 (MySQL fix)**: 15-30 mins ⏱️
- **Step 2 (Test auth)**: 5 mins ⏱️
- **Step 3 (Fix 5 services)**: 2-3 hours ⏱️
- **Step 4 (Start services)**: 15-20 mins ⏱️
- **Step 5 (Verify)**: 10-15 mins ⏱️

**Total: 3.5-4 hours**

---

## ✅ Success Criteria

When complete, you should have:

- [ ] MySQL root password issue resolved
- [ ] All 7 services building without Lombok errors
- [ ] All 7 service JAR files created in target/
- [ ] All 7 services running and showing "UP" in Eureka
- [ ] Frontend loads on http://localhost:5173
- [ ] Can signup new user through frontend
- [ ] JWT token returned and stored
- [ ] No CORS errors in browser console
- [ ] Can login with created user
- [ ] End-to-end flow working: Frontend → Gateway → Auth → MySQL

---

**Created**: Feb 6, 2026  
**Status**: System 80% complete, 2 blockers identified  
**Next Step**: Resolve MySQL password issue (Option A or B above)
