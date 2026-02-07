# 🎯 Your Next 3 Steps (Copy-Paste Ready)

## Step 1: Fix MySQL Authentication (15-30 mins)

### Option A: Reset MySQL Root Password

**Window 1 - Stop MySQL:**
```powershell
Stop-Service MySQL95 -Force
```

**Window 2 - Start MySQL without authentication:**
```powershell
& "C:\Program Files\MySQL\MySQL Server 9.5\bin\mysqld.exe" --skip-grant-tables --shared-memory
```

**Window 3 - Connect and reset password:**
```powershell
cd "C:\Program Files\MySQL\MySQL Server 9.5\bin\"
.\mysql.exe -u root
```

Then paste this in MySQL prompt:
```sql
FLUSH PRIVILEGES;
ALTER USER 'root'@'localhost' IDENTIFIED BY 'root';
EXIT;
```

**Then restart MySQL:**
```powershell
Restart-Service MySQL95
```

**Verify it works:**
```powershell
cd "C:\Program Files\MySQL\MySQL Server 9.5\bin\"
.\mysql.exe -u root -proot -e "SHOW DATABASES;"
```

---

### Option B: Create New App User (If Option A Doesn't Work)

**Connect with your actual root password:**
```powershell
cd "C:\Program Files\MySQL\MySQL Server 9.5\bin\"
.\mysql.exe -u root -p
# When prompted, enter your actual MySQL root password
```

**Then paste this in MySQL prompt:**
```sql
CREATE USER 'jobportal'@'localhost' IDENTIFIED BY 'jobportal123';
GRANT ALL PRIVILEGES ON job_portal_*.* TO 'jobportal'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

**Then update all services. For each, edit `application.properties`:**

For **auth-service**:
```powershell
# Edit: C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\auth-service\src\main\resources\application.properties

# Change these lines:
spring.datasource.username=jobportal
spring.datasource.password=jobportal123
```

Repeat for: user-profile-service, job-service, application-service, resume-service, notification-service

---

## Step 2: Test Auth-Service (5 mins)

```powershell
cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\auth-service
java -jar target/auth-service-1.0-SNAPSHOT.jar
```

**You should see:**
```
Started AuthServiceApplication
Registering with Eureka Server
```

**If you see "Access denied" error:**
→ MySQL password still wrong, go back to Step 1

**If it starts successfully:**
→ MySQL is fixed! Kill this service and continue to Step 3

---

## Step 3: Fix 5 Services & Start Everything (3-4 hours)

### Service 1: User-Profile-Service (30 mins)

```powershell
cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\user-profile-service
grep -r "@Data" src/
```

For each file found, remove @Data and add getters/setters. Then build:

```powershell
mvn clean package -DskipTests
```

### Service 2: Job-Service (30 mins)

```powershell
cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\job-service
grep -r "@Data" src/
# Fix each file, then:
mvn clean package -DskipTests
```

### Service 3: Application-Service (30 mins)

```powershell
cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\application-service
grep -r "@Data" src/
# Fix each file, then:
mvn clean package -DskipTests
```

### Service 4: Resume-Service (30 mins)

```powershell
cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\resume-service
grep -r "@Data" src/
# Fix each file, then:
mvn clean package -DskipTests
```

### Service 5: Notification-Service (20 mins)

```powershell
cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\notification-service
grep -r "@Data" src/
# Fix each file, then:
mvn clean package -DskipTests
```

### Then Start ALL Services

**Open 8 separate PowerShell windows and run these commands:**

**Window 1:**
```powershell
cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\eureka-server
java -jar target/eureka-server-1.0-SNAPSHOT.jar
```

**Window 2:**
```powershell
cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\api-gateway
java -jar target/api-gateway-1.0-SNAPSHOT.jar
```

**Window 3:**
```powershell
cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\auth-service
java -jar target/auth-service-1.0-SNAPSHOT.jar
```

**Window 4:**
```powershell
cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\user-profile-service
java -jar target/user-profile-service-1.0-SNAPSHOT.jar
```

**Window 5:**
```powershell
cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\job-service
java -jar target/job-service-1.0-SNAPSHOT.jar
```

**Window 6:**
```powershell
cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\application-service
java -jar target/application-service-1.0-SNAPSHOT.jar
```

**Window 7:**
```powershell
cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\resume-service
java -jar target/resume-service-1.0-SNAPSHOT.jar
```

**Window 8:**
```powershell
cd C:\Users\Sandhya.SinghM\Desktop\Mmm\Job-Portal\notification-service
java -jar target/notification-service-1.0-SNAPSHOT.jar
```

---

## ✅ Verify Everything Works

### 1. Check Eureka Dashboard
Open: **http://localhost:8761**

You should see all 8 services listed as "UP" in green:
- eureka-server
- api-gateway
- auth-service
- user-profile-service
- job-service
- application-service
- resume-service
- notification-service

### 2. Test Signup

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

**Expected response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "email": "test@example.com"
}
```

### 3. Open Frontend

Open in browser: **http://localhost:5173**

Should load without any CORS errors.

---

## 🆘 If Something Goes Wrong

| Error | Solution |
|-------|----------|
| "Access denied for user 'root'" | Go back to Step 1, try Option B |
| "cannot find symbol: method getEmail()" | You missed removing @Data from a class, fix it |
| "Port already in use" | Kill all Java: `taskkill /F /IM java.exe` |
| "Service not showing in Eureka" | Restart that service in its terminal |
| "CORS error in browser" | API Gateway not running, start it |

---

## 📚 Need More Details?

- **Full setup guide**: Read `QUICK_START.md`
- **System overview**: Read `STATUS_AND_NEXT_STEPS.md`
- **Service-specific fixes**: Read `SERVICE_FIX_GUIDE.md`
- **Troubleshooting**: Read `TROUBLESHOOTING.md`
- **Architecture details**: Read `FINAL_STATUS_REPORT.md`

---

## ⏱️ Timeline

| Step | Time |
|------|------|
| Step 1: MySQL fix | 15-30 mins |
| Step 2: Test auth-service | 5 mins |
| Step 3a: Fix 5 services | 2-3 hours |
| Step 3b: Start all services | 10 mins |
| Verification | 10-15 mins |
| **TOTAL** | **3-4 hours** |

---

## 🚀 You're Almost Done!

System is 80% complete. Just need to:
1. ✅ Resolve MySQL password (get right credentials)
2. ✅ Apply Lombok fix to 5 services (copy-paste pattern)
3. ✅ Start all services (8 PowerShell windows)
4. ✅ Verify everything works

**Estimated time from now: 3-4 hours**

---

**START NOW**: Follow Step 1 above! 👆
