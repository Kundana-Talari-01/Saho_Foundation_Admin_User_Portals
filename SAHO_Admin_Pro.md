# SAHO Foundation Admin Portal - System Requirements Specification

## 1. Project Overview

### Project Name
SAHO Foundation Admin Portal

### Project Type
Full-stack Admin Dashboard Application

### Core Functionality
A comprehensive admin portal for managing students, sponsors, and volunteers with cascading location-based filtering and CRUD operations.

### Target Users
- SAHO Foundation administrators
- Program coordinators
- Data entry operators

---

## 2. Tech Stack

### Frontend
- Angular 17+ (latest stable)
- Angular Material UI
- Angular Reactive Forms
- Angular HTTP Client

### Backend
- Spring Boot 3.x (Java 17+)
- Spring Data JPA
- Spring Validation
- Spring Web

### Database
- PostgreSQL 15+

---

## 3. Module Structure

### Sidebar Navigation
1. **Dashboard** - Cascading filter interface with student table
2. **Students Management** - Full CRUD for students
3. **Sponsors / Volunteers** - Full CRUD for sponsors and volunteers

---

## 4. Database Schema

### Tables

#### State
| Column | Type | Constraints |
|--------|------|-------------|
| id | BIGSERIAL | PRIMARY KEY |
| name | VARCHAR(100) | NOT NULL, UNIQUE |

#### District
| Column | Type | Constraints |
|--------|------|-------------|
| id | BIGSERIAL | PRIMARY KEY |
| name | VARCHAR(100) | NOT NULL |
| state_id | BIGINT | FK → state.id |

#### Mandal
| Column | Type | Constraints |
|--------|------|-------------|
| id | BIGSERIAL | PRIMARY KEY |
| name | VARCHAR(100) | NOT NULL |
| district_id | BIGINT | FK → district.id |

#### Village
| Column | Type | Constraints |
|--------|------|-------------|
| id | BIGSERIAL | PRIMARY KEY |
| name | VARCHAR(100) | NOT NULL |
| mandal_id | BIGINT | FK → mandal.id |

#### Student
| Column | Type | Constraints |
|--------|------|-------------|
| id | BIGSERIAL | PRIMARY KEY |
| saho_id | VARCHAR(50) | UNIQUE |
| name | VARCHAR(200) | NOT NULL |
| gender | VARCHAR(10) | NOT NULL |
| age | INTEGER | |
| date_of_birth | DATE | |
| class | VARCHAR(20) | |
| aadhaar | VARCHAR(12) | UNIQUE |
| phone_number | VARCHAR(15) | |
| orphan_status | VARCHAR(20) | NOT NULL |
| guardian_name | VARCHAR(200) | |
| who_died | VARCHAR(200) | |
| caste | VARCHAR(50) | |
| photo_url | VARCHAR(500) | |
| village_id | BIGINT | FK → village.id |
| sponsor_id | BIGINT | FK → sponsor_volunteer.id (nullable) |
| created_at | TIMESTAMP | DEFAULT NOW() |
| updated_at | TIMESTAMP | |

#### SponsorVolunteer
| Column | Type | Constraints |
|--------|------|-------------|
| id | BIGSERIAL | PRIMARY KEY |
| name | VARCHAR(200) | NOT NULL |
| role | VARCHAR(20) | NOT NULL (SPONSOR/VOLUNTEER) |
| location | VARCHAR(200) | |
| donated_amount | DECIMAL(12,2) | DEFAULT 0 |
| members_sponsored | INTEGER | DEFAULT 0 |
| status | VARCHAR(20) | DEFAULT 'ACTIVE' |
| created_at | TIMESTAMP | DEFAULT NOW() |
| updated_at | TIMESTAMP | |

---

## 5. API Endpoints

### Student APIs
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/students | Create new student |
| GET | /api/students/{id} | Get student by ID |
| GET | /api/students/by-village/{villageId} | Get students by village |
| PUT | /api/students/{id} | Update student |
| DELETE | /api/students/{id} | Delete student |
| GET | /api/students | Get all students (paginated) |

### Sponsor APIs
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/sponsors | Create sponsor |
| GET | /api/sponsors | Get all sponsors |
| GET | /api/sponsors?status={status} | Get sponsors by status |
| GET | /api/sponsors/{id} | Get sponsor by ID |
| PUT | /api/sponsors/{id} | Update sponsor |
| DELETE | /api/sponsors/{id} | Delete sponsor |

### Location APIs
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/locations/states | Get all states |
| GET | /api/locations/districts/by-state/{stateId} | Get districts by state |
| GET | /api/locations/mandals/by-district/{districtId} | Get mandals by district |
| GET | /api/locations/villages/by-mandal/{mandalId} | Get villages by mandal |

---

## 6. Frontend Components

### Core Components
1. **AppComponent** - Root component with router-outlet
2. **SidebarComponent** - Navigation sidebar
3. **DashboardComponent** - Cascading filter dashboard
4. **StudentListComponent** - Student table with actions
5. **StudentFormComponent** - Add/Edit student form
6. **StudentProfileComponent** - Student detail view
7. **SponsorListComponent** - Sponsor table with filters
8. **SponsorFormComponent** - Add/Edit sponsor form

### Angular Services
1. **StudentService** - HTTP client for student APIs
2. **SponsorService** - HTTP client for sponsor APIs
3. **LocationService** - HTTP client for location APIs

---

## 7. Validation Rules

### Student Fields
- SAHO_ID: Required, unique
- Name: Required, min 2 chars
- Gender: Required (Male/Female/Other)
- Age: 0-25
- Date of Birth: Valid date, not future
- Aadhaar: 12 digits, unique
- Phone: 10 digits
- Orphan Status: Required (ORPHAN/SEMI_ORPHAN/NON_ORPHAN)
- State/District/Mandal/Village: Required

### Sponsor Fields
- Name: Required, min 2 chars
- Role: Required (SPONSOR/VOLUNTEER)
- Status: ACTIVE/INACTIVE
- Donated Amount: >= 0

---

## 8. Response Structure

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... },
  "timestamp": "2026-04-21T10:00:00Z"
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "errors": ["Validation error 1", "Validation error 2"],
  "timestamp": "2026-04-21T10:00:00Z"
}
```

---

## 9. UI/UX Requirements

### Layout
- Fixed sidebar navigation (250px width)
- Main content area with padding
- Header with page title

### Colors
- Primary: #1976d2 (Blue)
- Accent: #ff4081 (Pink)
- Success: #4caf50 (Green)
- Error: #f44336 (Red)
- Background: #f5f5f5 (Light Gray)

### Tables
- Alternating row colors
- Action buttons with icons
- Pagination (10 items per page)

### Forms
- Material form fields
- Validation messages below fields
- Cancel and Submit buttons

### Status Badges
- Active: Green badge
- Inactive: Red badge
