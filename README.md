# Placement Portal

A comprehensive career development and job placement platform for students and recruiters. This full-stack application provides tools for job searching, skill development, mock interviews, and professional networking.

![Placement Portal Banner](docs/images/banner.png)

## 🚀 Features

### For Students
- **Job Search & Application**: Browse and apply to thousands of job opportunities and internships

![Job Search](docs/images/job-search.png)

- **Skill Development**: Access comprehensive training programs and courses
- **Mock Interviews**: Practice with AI-powered mock interviews to improve interview skills
- **Resume Analysis**: Upload resumes for AI-powered analysis and ranking

![Resume Upload](docs/images/resume-upload.png)

- **Career Dashboard**: Track applications, interview schedules, and offers
- **Learning Resources**: Access aptitude tests, coding challenges, and technical interview prep
- **Alumni Network**: Connect with alumni for mentorship and guidance
- **Campus Drives**: Stay updated with upcoming campus recruitment events

![Student Dashboard](docs/images/student-dashboard.png)

### For Recruiters
- **Job Posting**: Create and manage job listings

![Job Posting](docs/images/job-posting.png)

- **Candidate Management**: Review applications and track candidate progress
- **Resume Screening**: AI-powered resume filtering and ranking
- **Interview Scheduling**: Schedule and manage interview rounds
- **Analytics Dashboard**: Track recruitment metrics and insights

![Recruiter Dashboard](docs/images/recruiter-dashboard.png)

### For Administrators
- **User Management**: Manage students, recruiters, and admin accounts
- **System Configuration**: Configure platform settings and parameters
- **Analytics**: View platform-wide usage statistics and reports

![Admin Dashboard](docs/images/admin-dashboard.png)

## 🛠 Technology Stack

### Backend
- **Java 17** - Programming language
- **Spring Boot 3.2.0** - Application framework
- **Spring Security** - Authentication and authorization
- **Spring Data JPA** - Database operations
- **JWT (JSON Web Token)** - Token-based authentication
- **H2 Database** - In-memory database (development)
- **MySQL** - Production database
- **Redis** - Caching and session management
- **Maven** - Build tool
- **Swagger UI** - API documentation

![Backend Architecture](docs/images/backend-architecture.png)

### Frontend
- **React 18** - UI framework
- **React Router 6** - Client-side routing
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **Socket.io** - Real-time communication
- **Chart.js** - Data visualization
- **React Query** - Data fetching and caching
- **React Hook Form** - Form management
- **Framer Motion** - Animations

![Frontend Architecture](docs/images/frontend-architecture.png)

## 📋 Prerequisites

Before running this application, ensure you have the following installed:

- **Java Development Kit (JDK) 17** or higher
- **Maven 3.8+** (or use the included Maven wrapper)
- **Node.js 18+** and **npm**
- **Git** (for version control)

## 🔧 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/Venkatreddy135999/placement-portal.git
cd placement-portal
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd placement-portal
```

Build the project:

```bash
# Using Maven wrapper (recommended)
.\mvnw.cmd clean install

# Or using system Maven
mvn clean install
```

### 3. Frontend Setup

Navigate to the frontend directory:

```bash
cd src/main/resources/templates/frontend
```

Install dependencies:

```bash
npm install
```

## 🚀 Running the Application

### Running Backend

From the `placement-portal` directory:

```bash
# Using Maven wrapper
.\mvnw.cmd spring-boot:run

# Or using system Maven
mvn spring-boot:run
```

The backend will start on `http://localhost:8081`

![Backend Running](docs/images/backend-running.png)

### Running Frontend

From the frontend directory:

```bash
cd src/main/resources/templates/frontend
npm start
```

The frontend will start on `http://localhost:3000`

![Frontend Running](docs/images/frontend-running.png)

### Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8081/api
- **API Documentation**: http://localhost:8081/api/swagger-ui.html

![API Documentation](docs/images/swagger-ui.png)

## 📦 Deployment

### Local Deployment

The application can be run locally as described above. For network access from other devices:

1. Configure Windows Firewall to allow ports 3000 and 8081
2. Use your network IP address instead of localhost
3. Update CORS configuration in `application.properties`

### Cloud Deployment (Railway)

#### Prerequisites
- GitHub account with the repository pushed
- Railway account (free tier available)

#### Backend Deployment

1. Go to https://railway.app
2. Click "New Project" → "Deploy from GitHub repo"
3. Select the `placement-portal` repository
4. Railway will detect the Java Spring Boot project
5. Configure environment variables:
   - `JWT_SECRET`: Your JWT secret key
   - `CORS_ALLOWED_ORIGINS`: `*`
6. Click "Deploy"

#### Frontend Deployment

1. In Railway, click "New Project" → "Deploy from GitHub repo"
2. Select the same repository
3. Railway will detect the React project
4. Configure environment variables:
   - `REACT_APP_API_URL`: Your backend Railway URL
5. Click "Deploy"

#### Accessing Deployed Application

Railway will provide URLs for both services:
- Frontend: `https://your-app-name.railway.app`
- Backend: `https://your-backend-name.railway.app`

### Docker Deployment

Docker configuration is available in the `docker/` directory:

```bash
cd docker
docker-compose up -d
```

This will start:
- MySQL database on port 3306
- Redis cache on port 6379
- Backend service on port 8080
- Frontend service on port 3000

## 🔐 Environment Variables

### Backend Environment Variables

Create a `.env` file in the backend directory or configure in Railway:

```properties
# Server
SERVER_PORT=8081

# Database
SPRING_DATASOURCE_URL=jdbc:h2:mem:placement_portal
SPRING_DATASOURCE_USERNAME=sa
SPRING_DATASOURCE_PASSWORD=

# JWT
JWT_SECRET=404E635266556A586E3272357538782F413F4428472B4B6250645367566B5970
JWT_EXPIRATION=86400000

# CORS
CORS_ALLOWED_ORIGINS=*

# File Upload
MAX_FILE_SIZE=10MB

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
```

### Frontend Environment Variables

Create a `.env` file in the frontend directory:

```properties
HOST=0.0.0.0
PORT=3000
REACT_APP_API_URL=http://localhost:8081/api
```

## 📁 Project Structure

```
placement-portal/
├── placement-portal/                 # Backend (Spring Boot)
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   └── com/placement/
│   │   │   │       ├── controller/   # REST controllers
│   │   │   │       ├── service/      # Business logic
│   │   │   │       ├── repository/  # Data access layer
│   │   │   │       ├── model/        # Entity classes
│   │   │   │       ├── dto/          # Data transfer objects
│   │   │   │       ├── security/     # Security configuration
│   │   │   │       └── config/       # Application configuration
│   │   │   └── resources/
│   │   │       ├── application.properties
│   │   │       └── templates/
│   │   │           └── frontend/     # React frontend
│   │   │               ├── src/
│   │   │               │   ├── components/
│   │   │               │   ├── pages/
│   │   │               │   ├── services/
│   │   │               │   ├── context/
│   │   │               │   └── hooks/
│   │   │               ├── public/
│   │   │               ├── package.json
│   │   │               └── tailwind.config.js
│   │   └── test/
│   ├── pom.xml
│   ├── Procfile
│   └── railway.json
├── docker/                           # Docker configuration
│   ├── Dockerfile.backend
│   ├── Dockerfile.frontend
│   ├── docker-compose.yml
│   └── nginx.conf
├── docs/                             # Documentation
│   └── images/                       # Screenshots and diagrams
│       ├── banner.png
│       ├── student-dashboard.png
│       ├── recruiter-dashboard.png
│       ├── admin-dashboard.png
│       ├── backend-architecture.png
│       ├── frontend-architecture.png
│       ├── backend-running.png
│       ├── frontend-running.png
│       ├── swagger-ui.png
│       ├── job-search.png
│       ├── profile-management.png
│       ├── resume-upload.png
│       └── railway-deployment.png
├── .gitignore
└── README.md
```

![Project Structure Diagram](docs/images/project-structure.png)

## 🔌 API Documentation

The API documentation is available via Swagger UI when the backend is running:

**Swagger UI**: http://localhost:8081/api/swagger-ui.html

### Main API Endpoints

#### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/refresh` - Refresh JWT token

#### Student Endpoints
- `GET /api/students/profile` - Get student profile
- `PUT /api/students/profile` - Update student profile
- `POST /api/students/resume` - Upload resume
- `GET /api/students/jobs` - Get job listings
- `POST /api/students/jobs/{id}/apply` - Apply for job

#### Recruiter Endpoints
- `POST /api/recruiters/jobs` - Create job posting
- `GET /api/recruiters/jobs` - Get recruiter's jobs
- `GET /api/recruiters/applications` - Get job applications
- `PUT /api/recruiters/applications/{id}/status` - Update application status

#### Admin Endpoints
- `GET /api/admin/users` - Get all users
- `PUT /api/admin/users/{id}/status` - Update user status
- `GET /api/admin/analytics` - Get platform analytics

## 🧪 Testing

### Backend Testing

```bash
cd placement-portal
mvn test
```

### Frontend Testing

```bash
cd src/main/resources/templates/frontend
npm test
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 👥 Authors

- **Venkat Reddy** - Initial development

## 🙏 Acknowledgments

- Spring Boot team for the excellent framework
- React community for the amazing UI library
- Railway for the easy deployment platform

## 📞 Support

For support, please open an issue in the GitHub repository or contact the development team.

## 🔄 Version History

- **1.0.0** - Initial release with core features
  - User authentication and authorization
  - Student dashboard and profile management
  - Job search and application system
  - Resume upload and analysis
  - Mock interview system
  - Recruiter dashboard
  - Admin panel

## 🚧 Future Enhancements

- Integration with LinkedIn for profile import
- Video interview capabilities
- Advanced AI-powered job matching
- Mobile application (React Native)
- Integration with multiple job boards
- Advanced analytics and reporting
- Gamification elements for learning
- Integration with learning management systems

## 📸 Adding Images to README

To add screenshots and images to this README:

1. **Take Screenshots**: Capture screenshots of the application features
   - Student dashboard, job search, profile management
   - Recruiter dashboard, job posting, candidate management
   - Admin dashboard, user management
   - Backend and frontend running states
   - API documentation (Swagger UI)
   - Architecture diagrams

2. **Place Images**: Save images in the `docs/images/` directory
   - Recommended format: PNG or JPG
   - Recommended size: 1200x800 pixels for better visibility
   - Use descriptive filenames matching the image references in README

3. **Image List**: The following images are referenced in this README:
   - `banner.png` - Project banner image
   - `student-dashboard.png` - Student dashboard screenshot
   - `recruiter-dashboard.png` - Recruiter dashboard screenshot
   - `admin-dashboard.png` - Admin dashboard screenshot
   - `backend-architecture.png` - Backend architecture diagram
   - `frontend-architecture.png` - Frontend architecture diagram
   - `backend-running.png` - Backend running screenshot
   - `frontend-running.png` - Frontend running screenshot
   - `swagger-ui.png` - API documentation screenshot
   - `job-search.png` - Job search feature screenshot
   - `job-posting.png` - Job posting feature screenshot
   - `profile-management.png` - Profile management screenshot
   - `resume-upload.png` - Resume upload feature screenshot
   - `project-structure.png` - Project structure diagram
   - `railway-deployment.png` - Railway deployment screenshot

4. **Update References**: If you change image filenames, update the corresponding references in this README file.

5. **Best Practices**:
   - Use consistent styling for all screenshots
   - Ensure sensitive data is not visible in screenshots
   - Use high-resolution images for better readability
   - Consider using image compression tools to reduce file size
