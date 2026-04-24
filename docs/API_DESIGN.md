# SAHO Foundation Admin Portal - API Design

## Base URL
```
http://localhost:8080/api
```

## Standard Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... },
  "timestamp": "2026-04-21T10:00:00"
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "errors": ["Validation error 1", "Validation error 2"],
  "timestamp": "2026-04-21T10:00:00"
}
```

---

## Student APIs

### Create Student
```
POST /api/students
Content-Type: application/json

Request Body:
{
  "sahoId": "SAHO-011",
  "name": "John Doe",
  "gender": "Male",
  "age": 10,
  "dateOfBirth": "2016-03-15",
  "studentClass": "5th Class",
  "aadhaar": "123456789012",
  "phoneNumber": "9876543210",
  "orphanStatus": "ORPHAN",
  "guardianName": "Jane Doe",
  "whoDied": "Father",
  "caste": "BC",
  "villageId": 1,
  "sponsorId": 1
}

Response (201 Created):
{
  "success": true,
  "message": "Student created successfully",
  "data": { ... },
  "timestamp": "2026-04-21T10:00:00"
}
```

### Get All Students (Paginated)
```
GET /api/students?page=0&size=10

Response (200 OK):
{
  "success": true,
  "message": "Operation successful",
  "data": {
    "content": [...],
    "totalElements": 100,
    "totalPages": 10,
    "size": 10,
    "number": 0
  },
  "timestamp": "2026-04-21T10:00:00"
}
```

### Get Students By Village
```
GET /api/students/by-village/{villageId}

Response (200 OK):
{
  "success": true,
  "message": "Operation successful",
  "data": [...],
  "timestamp": "2026-04-21T10:00:00"
}
```

### Get Student By ID
```
GET /api/students/{id}

Response (200 OK):
{
  "success": true,
  "message": "Operation successful",
  "data": { ... },
  "timestamp": "2026-04-21T10:00:00"
}
```

### Update Student
```
PUT /api/students/{id}
Content-Type: application/json

Request Body:
{
  "sahoId": "SAHO-011",
  "name": "John Updated",
  "gender": "Male",
  ...
}

Response (200 OK):
{
  "success": true,
  "message": "Student updated successfully",
  "data": { ... },
  "timestamp": "2026-04-21T10:00:00"
}
```

### Delete Student
```
DELETE /api/students/{id}

Response (200 OK):
{
  "success": true,
  "message": "Student deleted successfully",
  "data": null,
  "timestamp": "2026-04-21T10:00:00"
}
```

---

## Sponsor APIs

### Create Sponsor
```
POST /api/sponsors
Content-Type: application/json

Request Body:
{
  "name": "New Sponsor",
  "role": "SPONSOR",
  "location": "Hyderabad, Telangana",
  "donatedAmount": 50000.00,
  "membersSponsored": 3,
  "status": "ACTIVE"
}

Response (201 Created):
{
  "success": true,
  "message": "Sponsor created successfully",
  "data": { ... },
  "timestamp": "2026-04-21T10:00:00"
}
```

### Get All Sponsors
```
GET /api/sponsors

Response (200 OK):
{
  "success": true,
  "message": "Operation successful",
  "data": [...],
  "timestamp": "2026-04-21T10:00:00"
}
```

### Get Sponsors By Status
```
GET /api/sponsors?status=ACTIVE

Response (200 OK):
{
  "success": true,
  "message": "Operation successful",
  "data": [...],
  "timestamp": "2026-04-21T10:00:00"
}
```

### Get Sponsor By ID
```
GET /api/sponsors/{id}

Response (200 OK):
{
  "success": true,
  "message": "Operation successful",
  "data": { ... },
  "timestamp": "2026-04-21T10:00:00"
}
```

### Update Sponsor
```
PUT /api/sponsors/{id}
Content-Type: application/json

Request Body:
{
  "name": "Updated Sponsor",
  "role": "VOLUNTEER",
  "location": "Bangalore",
  "donatedAmount": 75000.00,
  "membersSponsored": 5,
  "status": "ACTIVE"
}

Response (200 OK):
{
  "success": true,
  "message": "Sponsor updated successfully",
  "data": { ... },
  "timestamp": "2026-04-21T10:00:00"
}
```

### Delete Sponsor
```
DELETE /api/sponsors/{id}

Response (200 OK):
{
  "success": true,
  "message": "Sponsor deleted successfully",
  "data": null,
  "timestamp": "2026-04-21T10:00:00"
}
```

---

## Location APIs

### Get All States
```
GET /api/locations/states

Response (200 OK):
{
  "success": true,
  "message": "Operation successful",
  "data": [
    { "id": 1, "name": "Andhra Pradesh" },
    { "id": 2, "name": "Telangana" },
    ...
  ],
  "timestamp": "2026-04-21T10:00:00"
}
```

### Get Districts By State
```
GET /api/locations/districts/by-state/{stateId}

Response (200 OK):
{
  "success": true,
  "message": "Operation successful",
  "data": [
    { "id": 1, "name": "Anantapur", "stateId": 1, "stateName": "Andhra Pradesh" },
    { "id": 2, "name": "Chittoor", "stateId": 1, "stateName": "Andhra Pradesh" },
    ...
  ],
  "timestamp": "2026-04-21T10:00:00"
}
```

### Get Mandals By District
```
GET /api/locations/mandals/by-district/{districtId}

Response (200 OK):
{
  "success": true,
  "message": "Operation successful",
  "data": [
    { "id": 1, "name": "Anantapur", "districtId": 1, "districtName": "Anantapur" },
    { "id": 2, "name": "Dharmavaram", "districtId": 1, "districtName": "Anantapur" },
    ...
  ],
  "timestamp": "2026-04-21T10:00:00"
}
```

### Get Villages By Mandal
```
GET /api/locations/villages/by-mandal/{mandalId}

Response (200 OK):
{
  "success": true,
  "message": "Operation successful",
  "data": [
    { "id": 1, "name": "Anantapur Town", "mandalId": 1, "mandalName": "Anantapur" },
    { "id": 2, "name": "Subash Nagar", "mandalId": 1, "mandalName": "Anantapur" },
    ...
  ],
  "timestamp": "2026-04-21T10:00:00"
}
```

---

## Error Codes

| HTTP Status | Error Type | Description |
|-------------|------------|-------------|
| 400 | Bad Request | Invalid input data |
| 404 | Not Found | Resource not found |
| 409 | Conflict | Duplicate entry (e.g., SAHO ID) |
| 500 | Internal Server Error | Unexpected server error |

---

## Validation Rules

### Student
- `sahoId`: Required, unique, max 50 chars
- `name`: Required, min 2 chars, max 200 chars
- `gender`: Required
- `age`: 0-25
- `aadhaar`: 12 digits (optional)
- `phoneNumber`: 10 digits (optional)
- `orphanStatus`: Required (ORPHAN, SEMI_ORPHAN, NON_ORPHAN)

### Sponsor
- `name`: Required, min 2 chars, max 200 chars
- `role`: Required (SPONSOR, VOLUNTEER)
- `donatedAmount`: >= 0
- `membersSponsored`: >= 0
- `status`: ACTIVE or INACTIVE
