# SAHO Foundation Admin Portal

A full-stack portal for SAHO administration, student management, sponsors/volunteers, student login, and student dashboard/profile access.

## Project Structure

```text
SAHO_Admin_Pro/
├── database/
│   └── schema.sql
├── backend/
│   └── src/main/java/com/saho/foundation/
│       ├── config/
│       ├── controller/
│       ├── dto/
│       ├── entity/
│       ├── exception/
│       ├── repository/
│       ├── security/
│       └── service/
└── frontend/
    └── src/app/
        ├── components/
        ├── guards/
        ├── interceptors/
        ├── models/
        └── services/
```

## Prerequisites

- Java 17+
- Maven 3.8+
- Node.js 18+
- PostgreSQL 15+
- Angular CLI 17+, installed locally through `npm install`

## Database Setup

The backend currently uses:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/saho_foundation1
spring.datasource.username=postgres
spring.datasource.password=Kundana@2002
```

Create the database if it does not exist:

```powershell
$env:PGPASSWORD="Kundana@2002"
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -h localhost -p 5432 -U postgres -d postgres -c "CREATE DATABASE saho_foundation1;"
Remove-Item Env:PGPASSWORD
```

Run the schema:

```powershell
cd "C:\Users\HP\OneDrive\Documents\Desktop\SAHO_Admin_Pro"

$env:PGPASSWORD="Kundana@2002"
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -h localhost -p 5432 -U postgres -d saho_foundation1 -f ".\database\schema.sql"
Remove-Item Env:PGPASSWORD
```

Important: `database/schema.sql` drops and recreates the app tables. Use it for local testing only if you are okay with replacing existing table data.

Verify the login seed data:

```powershell
$env:PGPASSWORD="Kundana@2002"
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -h localhost -p 5432 -U postgres -d saho_foundation1 -c "SELECT id, username, role, enabled FROM admin_user;"
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -h localhost -p 5432 -U postgres -d saho_foundation1 -c "SELECT saho_id, name FROM student ORDER BY id LIMIT 5;"
Remove-Item Env:PGPASSWORD
```

## Backend Setup

The backend currently runs on:

```text
http://localhost:9090
```

Run it:

```powershell
cd "C:\Users\HP\OneDrive\Documents\Desktop\SAHO_Admin_Pro\backend"
mvn spring-boot:run
```

Build check:

```powershell
cd "C:\Users\HP\OneDrive\Documents\Desktop\SAHO_Admin_Pro\backend"
mvn -DskipTests compile
```

## Frontend Setup

The frontend proxy is configured to send `/api` requests to:

```text
http://localhost:9090
```

Install dependencies:

```powershell
cd "C:\Users\HP\OneDrive\Documents\Desktop\SAHO_Admin_Pro\frontend"
npm install
```

Run the Angular development server:

```powershell
cd "C:\Users\HP\OneDrive\Documents\Desktop\SAHO_Admin_Pro\frontend"
npm start
```

Open:

```text
http://localhost:4200
```

Build check:

```powershell
cd "C:\Users\HP\OneDrive\Documents\Desktop\SAHO_Admin_Pro\frontend"
npm run build
```

## Login Data

Admin login:

```text
URL: http://localhost:4200/login
Username: admin
Password: admin123
```

Student login:

```text
URL: http://localhost:4200/student-login
SAHO ID: SAHO-001
Password: student123
```

All seeded students in `schema.sql` use the password `student123`.

## Features

### Admin

- Admin JWT login
- Dashboard with cascading filters: State -> District -> Mandal -> Village
- Student listing by selected village
- Student CRUD
- Sponsor/volunteer CRUD
- Sponsor status filters
- Excel export support

### Student

- Student login with SAHO ID and password
- Student JWT session
- Student profile/dashboard route
- Sponsor details for the logged-in student
- Student-to-sponsor message support

## API Endpoints

### Auth APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/login | Admin login |
| POST | /api/student-auth/login | Student login |

### Student APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/students | Get all students, paginated |
| GET | /api/students/{id} | Get student by ID |
| GET | /api/students/by-village/{villageId} | Get students by village |
| GET | /api/students/export/excel | Export students to Excel |
| POST | /api/students | Create student |
| PUT | /api/students/{id} | Update student |
| DELETE | /api/students/{id} | Delete student |

### Student Profile APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/student/profile | Get logged-in student profile |
| GET | /api/student/sponsor | Get logged-in student's sponsor |
| POST | /api/student/messages/send | Send sponsor message |

### Sponsor APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/sponsors | Get all sponsors |
| GET | /api/sponsors?status=ACTIVE | Get sponsors by status |
| GET | /api/sponsors/{id} | Get sponsor by ID |
| POST | /api/sponsors | Create sponsor |
| PUT | /api/sponsors/{id} | Update sponsor |
| DELETE | /api/sponsors/{id} | Delete sponsor |

### Location APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/locations/states | Get all states |
| GET | /api/locations/districts/by-state/{id} | Get districts by state |
| GET | /api/locations/mandals/by-district/{id} | Get mandals by district |
| GET | /api/locations/villages/by-mandal/{id} | Get villages by mandal |

## Development Notes

- Backend port: `9090`
- Frontend port: `4200`
- Frontend proxy file: `frontend/proxy.conf.json`
- Database validation is enabled with `spring.jpa.hibernate.ddl-auto=validate`, so the schema must already exist before backend startup.
- Mail settings in `application.properties` are placeholders. Configure them before testing real email sending.
