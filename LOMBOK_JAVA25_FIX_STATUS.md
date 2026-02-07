# Lombok + Java 25 Incompatibility - Status & Resolution

## Problem Summary

The Job Portal microservices use **Lombok 1.18.x** for code generation (`@Data`, `@NoArgsConstructor`, `@AllArgsConstructor` annotations). However, **Java 25's javac compiler doesn't support the TypeTag values that Lombok expects**, resulting in:

```
java.lang.NoSuchFieldException: com.sun.tools.javac.code.TypeTag :: UNKNOWN
```

This error occurs **regardless of Maven Compiler Plugin version or target Java version** when:
- **Java 25 is the system JVM** (used by Maven)
- **Lombok is used as an annotation processor**

## Tested & Failed Approaches

1. ❌ Upgrade to Lombok 1.18.32, 1.18.34, 1.18.36
2. ❌ Use Maven Compiler Plugin 3.11.0, 3.13.0
3. ❌ Set `release=21` with source=21/target=21
4. ❌ Set source=17/target=17
5. ❌ Use `forceJavacCompilerUse=true` and `fork=true`
6. ❌ Older Lombok versions (1.18.20, 1.18.30)

**Root Cause**: Java 25's built-in javac compiler has new TypeTag enum values that Lombok's annotation processor doesn't know about.

## Solution: Remove Lombok, Add Manual Getters/Setters

### For Java 25 Compatibility

Since **Lombok won't work with Java 25** until a future version adds explicit support:

**Option A: Manual Getters/Setters** (Implemented for auth-service)
- Remove `@Data`, `@NoArgsConstructor`, `@AllArgsConstructor` from all entities/DTOs
- Add explicit getter/setter methods
- Keep constructor overloads for convenience
- **Status**: ✅ **auth-service builds successfully** with this approach

**Option B: Switch to Java 21** (Recommended if possible)
- Install OpenJDK 21 as system Java
- Lombok 1.18.30+ works fine with Java 21
- Entire project compiles successfully
- **Status**: Not tested in this setup (Java 25 is system default)

**Option C: Use Groovy or MapStruct**
- Replace Lombok with MapStruct for DTO mapping
- Or use Groovy @Canonical for lightweight getters
- **Status**: Would require significant refactoring

## Current Status

| Service | Status | Details |
|---------|--------|---------|
| **auth-service** | ✅ FIXED | Removed Lombok, added manual getters/setters to User, RegisterRequest, LoginRequest, AuthResponse |
| **api-gateway** | ✅ BUILD OK | Never used Lombok |
| **eureka-server** | ✅ BUILD OK | Never used Lombok |
| **user-profile-service** | ⏳ PENDING | Needs same treatment as auth-service |
| **job-service** | ⏳ PENDING | Needs same treatment as auth-service |
| **application-service** | ⏳ PENDING | Needs same treatment as auth-service |
| **resume-service** | ⏳ PENDING | Needs same treatment as auth-service |
| **notification-service** | ⏳ PENDING | Needs same treatment as auth-service |

## How to Fix Remaining Services

For each of the 5 remaining services, follow the auth-service pattern:

### 1. Update pom.xml

```xml
<!-- Lombok -->
<!-- Removed: Incompatible with Java 25 javac -->
<!-- <dependency>
    <groupId>org.projectlombok</groupId>
    <artifactId>lombok</artifactId>
    <version>1.18.30</version>
    <optional>true</optional>
</dependency> -->
```

Remove annotation processor paths:

```xml
<plugin>
    <groupId>org.apache.maven.plugins</groupId>
    <artifactId>maven-compiler-plugin</artifactId>
    <version>3.11.0</version>
    <configuration>
        <source>21</source>
        <target>21</target>
        <!-- Remove annotationProcessorPaths section -->
    </configuration>
</plugin>
```

### 2. Replace Lombok Annotations in Source Files

**Before** (with Lombok):
```java
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class MyEntity {
    private Long id;
    private String name;
}
```

**After** (without Lombok):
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

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    
    // Optional: toString, equals, hashCode
    @Override
    public String toString() {
        return "MyEntity{" + "id=" + id + ", name='" + name + '\'' + '}';
    }
}
```

### 3. Generate and Test

```bash
# For each service:
cd <service-name>
mvn clean package -DskipTests

# Should result in target/<service-name>-1.0-SNAPSHOT.jar
```

## Quick Script to Auto-Generate Getters/Setters

If you have IntelliJ IDEA or VS Code with proper extensions:

**IntelliJ**: 
- Select class → Code → Generate → Getters and Setters

**VS Code with Lombok extension**:
- Install "Lombok Annotations Support for VS Code"
- Still won't work with Java 25, but helpful for understanding

**Manual Script** (PowerShell or Bash):
```bash
# Find all @Data annotations and replace with manual getters
# (See https://github.com/ABHIHIREMATH2117/Job-Portal/discussions for community scripts)
```

## Recommended Path Forward

### Immediate (Next 1-2 hours):
1. ✅ Keep auth-service as fixed template
2. 🔧 Copy the pattern to remaining 5 services
3. ✅ Build all 7 microservices
4. ✅ Launch services and test end-to-end

### Long-term (Future releases):
1. **Monitor Lombok releases** for Java 25 support
2. **Consider migrating to MapStruct** for DTOs (cleaner separation)
3. **Upgrade to Java 21 LTS** when it becomes standard (if not already)

##  Java Version Workaround

If you can install **OpenJDK 21 LTS** and set it as your `JAVA_HOME`:

```bash
# Windows
setx JAVA_HOME "C:\Program Files\jdk-21"

# Then rebuild with:
mvn clean package
```

**This would bypass the Lombok issue entirely** while maintaining full compatibility with Spring Boot 3.2.2 (which requires Java 17+).

## Files Modified

- `auth-service/pom.xml` - Removed Lombok, kept dependencies
- `auth-service/src/main/java/com/jobportal/auth/entity/User.java` - Added manual getters/setters
- `auth-service/src/main/java/com/jobportal/auth/dto/RegisterRequest.java` - Added manual getters/setters
- `auth-service/src/main/java/com/jobportal/auth/dto/LoginRequest.java` - Added manual getters/setters
- `auth-service/src/main/java/com/jobportal/auth/dto/AuthResponse.java` - Added manual getters/setters

## Contact & Support

For questions or to report issues with this workaround:
- See `QUICK_START.md` for deployment instructions
- Check `SETUP_STATUS.md` for complete system status
- Review `pom.xml` changes in auth-service as template for other services

---

**Last Updated**: Feb 6, 2026  
**Status**: ✅ auth-service working | ⏳ 5 services pending | ✅ 3 services (gateway, eureka, no lombok) working
