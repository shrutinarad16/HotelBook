# Hotel Booking Backend - Spring Boot 3.5

Backend API for the Hotel Booking application built with Spring Boot 3.5, MySQL, and AWS S3.

## 📋 Quick Start

### Prerequisites
- Java 21 LTS
- Maven 3.8+
- MySQL 8.0+
- AWS S3 Account (for image storage)

### Setup Instructions

1. **Copy configuration template:**
   ```bash
   cp src/main/resources/application.properties.example src/main/resources/application.properties
   ```

2. **Configure your settings:**
   Edit `src/main/resources/application.properties` and update:
   - Database credentials
   - AWS S3 keys
   - JWT secret key
   - Server port (if needed)

3. **Build and run:**
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```

   Backend will start at `http://localhost:4040`

---

## 🏗️ Project Structure

```
src/
├── main/
│   ├── java/com/hotelbooking/
│   │   ├── controller/          # REST endpoints
│   │   ├── service/             # Business logic
│   │   ├── entity/              # JPA entities
│   │   ├── dto/                 # DTOs
│   │   ├── repo/                # Repositories
│   │   ├── security/            # JWT & security config
│   │   ├── exception/           # Exception handlers
│   │   ├── utils/               # Utilities
│   │   └── HotelBookingApplication.java
│   └── resources/
│       ├── application.properties (⚠️ .gitignored)
│       ├── application.properties.example
│       ├── static/
│       └── templates/
└── test/                        # Unit tests
```

---

## 🔧 Configuration

### Database Setup

```sql
CREATE DATABASE hotel_booking;
```

### application.properties

```properties
# Database
spring.datasource.url=jdbc:mysql://localhost:3306/hotel_booking
spring.datasource.username=your_username
spring.datasource.password=your_password

# JWT Secret (generate a strong one - minimum 32 characters)
jwt.secret=your_jwt_secret_key_here_minimum_32_characters
jwt.expiration-time=300000

# AWS S3
aws.s3.access.key=YOUR_AWS_ACCESS_KEY
aws.s3.secret.key=YOUR_AWS_SECRET_KEY
aws.region=ap-south-1
bucket-name=your-bucket-name
```

### Generate JWT Secret

```bash
# Using Java
java -cp . -c "import java.util.Base64; import java.security.SecureRandom; SecureRandom random = new SecureRandom(); byte[] bytes = new byte[32]; random.nextBytes(bytes); System.out.println(Base64.getEncoder().encodeToString(bytes));"

# Or use online JWT generators
```

---

## 🚀 Build & Run

### Development

```bash
# Build
mvn clean install

# Run
mvn spring-boot:run

# Run on custom port
mvn spring-boot:run -Dspring-boot.run.arguments="--server.port=8080"
```

### Package as JAR

```bash
mvn clean package
java -jar target/hotelbooking-0.0.1-SNAPSHOT.jar
```

---

## 🧪 Testing

```bash
# Run tests
mvn test

# Run specific test
mvn test -Dtest=YourTestClass

# Run with coverage
mvn jacoco:report
```

---

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Rooms
- `GET /api/rooms` - List rooms
- `GET /api/rooms/{id}` - Get room details
- `POST /api/rooms` - Create room (Admin)
- `PUT /api/rooms/{id}` - Update room (Admin)
- `DELETE /api/rooms/{id}` - Delete room (Admin)

### Bookings
- `GET /api/bookings` - User bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings/{id}` - Booking details
- `PUT /api/bookings/{id}` - Update booking
- `DELETE /api/bookings/{id}` - Cancel booking

### Users
- `GET /api/users/profile` - Get profile
- `PUT /api/users/profile` - Update profile

---

## 🔒 Security Configuration

### JWT Implementation
- Token-based authentication
- Configurable expiration time
- Secure secret key management

### Database Security
- Spring Security integration
- Password encryption
- Role-based access control

### AWS S3 Security
- Credential management
- Bucket policies
- SSL/TLS encryption

---

## 🛠️ Dependencies

Key dependencies (see `pom.xml` for complete list):

- Spring Boot Starter Web
- Spring Boot Starter Data JPA
- Spring Boot Starter Security
- MySQL Connector
- AWS SDK for S3
- JWT library
- Lombok

---

## 📊 Database Schema

### Users Table
- id (PK)
- username
- email
- password (encrypted)
- role
- created_at

### Rooms Table
- id (PK)
- title
- description
- price
- capacity
- image_url
- available
- created_at

### Bookings Table
- id (PK)
- user_id (FK)
- room_id (FK)
- check_in
- check_out
- status
- created_at

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Port 4040 in use | Change `server.port` in application.properties |
| MySQL not connecting | Verify MySQL is running and credentials are correct |
| JWT errors | Ensure secret key is minimum 32 characters |
| AWS S3 errors | Verify access keys and bucket permissions |
| Compilation errors | Run `mvn clean` and `mvn install` |

---

## 📚 Additional Resources

- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [Spring Data JPA](https://spring.io/projects/spring-data-jpa)
- [Spring Security](https://spring.io/projects/spring-security)
- [MySQL Documentation](https://dev.mysql.com/doc/)
- [AWS S3 Documentation](https://docs.aws.amazon.com/s3/)

---

## 📝 Notes

- ⚠️ `application.properties` is in `.gitignore` - never commit it
- Always use `application.properties.example` as template
- Keep JWT secret secure and rotate regularly
- Never hardcode credentials in code
- Use environment variables for production secrets

---

**Version:** 1.0.0  
**Last Updated:** June 2026
