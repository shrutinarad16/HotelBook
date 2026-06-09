# HotelBook - Hotel Booking Application

A full-stack hotel booking application built with **Spring Boot 3.5** (Backend) and **React** (Frontend). This application allows users to search hotels, book rooms, manage reservations, and provides admin functionality for room and booking management.

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [Features](#features)
- [API Documentation](#api-documentation)
- [Security Notes](#security-notes)
- [Contributing](#contributing)

---

## 🏢 Project Overview

HotelBook is a comprehensive hotel booking system with the following capabilities:

- **User Authentication**: Registration and login with JWT-based security
- **Room Management**: Browse available rooms with detailed information
- **Booking System**: Search, filter, and book hotel rooms
- **Admin Dashboard**: Manage rooms, bookings, and user profiles
- **AWS S3 Integration**: Image upload and storage for room photos
- **Responsive UI**: Mobile-friendly React frontend

---

## 🛠️ Tech Stack

### Backend

- **Java 21** LTS
- **Spring Boot 3.5.6**
- **Spring Security** - JWT authentication
- **Spring Data JPA** - ORM with Hibernate
- **MySQL** - Database
- **AWS S3** - Cloud storage for images
- **Maven** - Build management

### Frontend

- **React 18** - UI library
- **JavaScript (ES6+)** - Programming language
- **Axios** - HTTP client
- **React Router** - Client-side routing
- **CSS 3** - Styling

---

## 📁 Project Structure

```
HotelBook/
├── Backend/
│   └── hotelbooking/
│       ├── src/
│       │   ├── main/
│       │   │   ├── java/com/hotelbooking/
│       │   │   │   ├── controller/     # REST API endpoints
│       │   │   │   ├── service/        # Business logic
│       │   │   │   ├── entity/         # JPA entities
│       │   │   │   ├── dto/            # Data Transfer Objects
│       │   │   │   ├── repo/           # Data repositories
│       │   │   │   ├── security/       # Security configuration
│       │   │   │   ├── exception/      # Exception handlers
│       │   │   │   └── utils/          # Utility classes
│       │   │   └── resources/
│       │   │       └── application.properties  # Configuration
│       │   └── test/                   # Unit tests
│       ├── pom.xml                     # Maven dependencies
│       └── mvnw                        # Maven wrapper
├── Frontend/
│   └── hotel-booking/
│       └── hotel-booking-react-app/
│           ├── src/
│           │   ├── component/
│           │   │   ├── admin/          # Admin components
│           │   │   ├── auth/           # Authentication pages
│           │   │   ├── booking_rooms/  # Room booking pages
│           │   │   ├── common/         # Shared components
│           │   │   ├── home/           # Homepage
│           │   │   └── profile/        # User profile
│           │   ├── service/            # API services
│           │   ├── App.js              # Main app component
│           │   └── index.js            # Entry point
│           ├── public/
│           │   └── assets/images/      # Static images
│           └── package.json            # npm dependencies
└── README.md                           # This file
```

---

## 📦 Prerequisites

Before running the application, ensure you have the following installed:

### Backend Requirements

- **Java 21 LTS** - [Download](https://www.oracle.com/java/technologies/downloads/#java21)
- **Maven 3.8+** - [Download](https://maven.apache.org/download.cgi)
- **MySQL 8.0+** - [Download](https://dev.mysql.com/downloads/mysql/)

### Frontend Requirements

- **Node.js 16+** - [Download](https://nodejs.org/)
- **npm 8+** (comes with Node.js)

### Optional/External Services

- **AWS S3 Account** - For image storage
- **Git** - For version control

---

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/shrutinarad16/HotelBook.git
cd HotelBook
```

### 2. Database Setup

Create a MySQL database:

```sql
CREATE DATABASE hotel_booking;
```

### 3. Backend Configuration

1. Navigate to the backend directory:

   ```bash
   cd Backend/hotelbooking
   ```

2. Copy the example configuration:

   ```bash
   cp src/main/resources/application.properties.example src/main/resources/application.properties
   ```

3. Update `src/main/resources/application.properties` with your configuration:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/hotel_booking
   spring.datasource.username=your_mysql_user
   spring.datasource.password=your_mysql_password
   aws.s3.access.key=your_aws_access_key
   aws.s3.secret.key=your_aws_secret_key
   jwt.secret=your_jwt_secret_key_here
   ```

### 4. Frontend Configuration

1. Navigate to the frontend directory:

   ```bash
   cd Frontend/hotel-booking/hotel-booking-react-app
   ```

2. Create `.env` file:

   ```bash
   cp .env.example .env
   ```

3. Update `.env`:

   ```
   REACT_APP_API_BASE_URL=http://localhost:4040/api
   ```

4. Install dependencies:
   ```bash
   npm install
   ```

---

## ⚙️ Configuration

### Backend Configuration (`application.properties`)

| Property                     | Description                       | Example                                     |
| ---------------------------- | --------------------------------- | ------------------------------------------- |
| `spring.datasource.url`      | MySQL database connection         | `jdbc:mysql://localhost:3306/hotel_booking` |
| `spring.datasource.username` | Database user                     | `root`                                      |
| `spring.datasource.password` | Database password                 | (keep secure)                               |
| `jwt.secret`                 | JWT signing secret (min 32 chars) | Generated secret key                        |
| `jwt.expiration-time`        | JWT token expiration (ms)         | `300000` (5 minutes)                        |
| `aws.s3.access.key`          | AWS S3 access key                 | (from AWS console)                          |
| `aws.s3.secret.key`          | AWS S3 secret key                 | (keep secure)                               |
| `bucket-name`                | S3 bucket name                    | `hotel-images-bucket`                       |
| `aws.region`                 | AWS region                        | `ap-south-1`                                |

### Frontend Configuration (`.env`)

| Variable                 | Description          | Example                     |
| ------------------------ | -------------------- | --------------------------- |
| `REACT_APP_API_BASE_URL` | Backend API base URL | `http://localhost:4040/api` |

---

## ▶️ Running the Application

### Start Backend

```bash
cd Backend/hotelbooking

# Using Maven
mvn clean install
mvn spring-boot:run

# Application will start at http://localhost:4040
```

### Start Frontend

```bash
cd Frontend/hotel-booking/hotel-booking-react-app

# Install dependencies (first time only)
npm install

# Start development server
npm start

# Application will open at http://localhost:3000
```

---

## ✨ Features

### User Features

- ✅ User registration and authentication
- ✅ Search and filter hotels/rooms
- ✅ View detailed room information with images
- ✅ Book rooms for specific dates
- ✅ View booking history
- ✅ Edit user profile
- ✅ Manage bookings and reservations

### Admin Features

- ✅ Manage room inventory (add, edit, delete)
- ✅ View and manage all bookings
- ✅ Upload room images to AWS S3
- ✅ Monitor user bookings
- ✅ Handle booking cancellations

### Security Features

- ✅ JWT-based authentication
- ✅ Password encryption
- ✅ Role-based access control (User/Admin)
- ✅ Secure API endpoints
- ✅ CORS configuration

---

## 📚 API Documentation

### Authentication Endpoints

```
POST   /api/auth/register          - Register a new user
POST   /api/auth/login             - Login user
POST   /api/auth/logout            - Logout user
```

### Room Endpoints

```
GET    /api/rooms                  - Get all available rooms
GET    /api/rooms/{id}             - Get room details
POST   /api/rooms                  - Create room (Admin only)
PUT    /api/rooms/{id}             - Update room (Admin only)
DELETE /api/rooms/{id}             - Delete room (Admin only)
```

### Booking Endpoints

```
GET    /api/bookings               - Get user bookings
POST   /api/bookings               - Create new booking
GET    /api/bookings/{id}          - Get booking details
PUT    /api/bookings/{id}          - Update booking
DELETE /api/bookings/{id}          - Cancel booking
```

### User Endpoints

```
GET    /api/users/profile          - Get user profile
PUT    /api/users/profile          - Update user profile
```

---

## 🔒 Security Notes

### Important Security Practices

1. **Never commit `application.properties`** to version control
   - Use `application.properties.example` as a template
   - Add to `.gitignore` (already configured)

2. **Secure Credential Management**
   - Never hardcode secrets in code
   - Use environment variables for sensitive data in production
   - Rotate AWS S3 keys regularly

3. **JWT Configuration**
   - Use a strong, randomly generated secret key (minimum 32 characters)
   - Set appropriate expiration times based on your security requirements
   - Use HTTPS in production

4. **Database Security**
   - Use strong database passwords
   - Restrict database access to application server
   - Enable SSL connections in production

5. **AWS S3 Security**
   - Use IAM roles instead of hardcoding credentials when possible
   - Set appropriate bucket policies
   - Enable versioning and encryption

---

## 🐛 Troubleshooting

### Backend Issues

**Port 4040 already in use:**

```bash
# Change port in application.properties
server.port=4041
```

**Database connection failed:**

- Verify MySQL is running
- Check database credentials
- Ensure database exists

**JWT errors:**

- Ensure JWT secret is set (minimum 32 characters)
- Check token expiration settings

### Frontend Issues

**API not connecting:**

- Verify backend is running on correct port
- Check `REACT_APP_API_BASE_URL` in `.env`
- Verify CORS configuration in backend

**npm install fails:**

```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

---

## 📝 Contributing

1. Create a feature branch (`git checkout -b feature/AmazingFeature`)
2. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
3. Push to the branch (`git push origin feature/AmazingFeature`)
4. Open a Pull Request

---

## 📄 License

This project is open source and available under the MIT License.

---

## 👤 Author

**Shruti Narad**

- GitHub: [@shrutinarad16](https://github.com/shrutinarad16)
- Project: [HotelBook](https://github.com/shrutinarad16/HotelBook)

---

## 📞 Support

For support, email or create an issue on the [GitHub repository](https://github.com/shrutinarad16/HotelBook/issues).

---

## 🎯 Roadmap

- [ ] Unit and integration tests
- [ ] Docker containerization
- [ ] Payment gateway integration
- [ ] Email notifications
- [ ] Advanced search filters
- [ ] User reviews and ratings
- [ ] API rate limiting
- [ ] Deployment to Azure

---

**Last Updated:** June 2026  
**Version:** 1.0.0
