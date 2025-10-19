# Alpha Wash - Backend Integration Contracts

## Overview
This document outlines the API contracts for integrating the Alpha Wash frontend with the FastAPI backend.

## Current Mock Data (to be replaced)
- **Waitlist Signup**: `mockWaitlistSignup()` in `/app/frontend/src/mock.js`
- **Contact Form**: `mockContactSubmit()` in `/app/frontend/src/mock.js`

## Database Collections

### 1. Waitlist Collection (`waitlist`)
**Purpose**: Store email signups for product launch notifications

**Schema**:
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, unique),
  created_at: DateTime (auto),
  status: String (default: "active")
}
```

### 2. Contact Messages Collection (`contact_messages`)
**Purpose**: Store contact form submissions

**Schema**:
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required),
  subject: String (required),
  message: String (required),
  created_at: DateTime (auto),
  status: String (default: "unread")
}
```

## API Endpoints

### Waitlist Endpoints

#### POST /api/waitlist
**Purpose**: Add new email to waitlist

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com"
}
```

**Success Response (201)**:
```json
{
  "success": true,
  "message": "Successfully joined the waitlist!",
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Error Response (400 - Duplicate)**:
```json
{
  "success": false,
  "message": "This email is already on our waitlist!"
}
```

**Error Response (422 - Validation)**:
```json
{
  "success": false,
  "message": "Invalid email format"
}
```

#### GET /api/waitlist (Optional - for admin)
**Purpose**: Retrieve all waitlist entries

**Success Response (200)**:
```json
{
  "success": true,
  "count": 150,
  "data": [...]
}
```

### Contact Form Endpoints

#### POST /api/contact
**Purpose**: Submit contact form message

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Product Inquiry",
  "message": "I'd like to learn more about..."
}
```

**Success Response (201)**:
```json
{
  "success": true,
  "message": "Message sent successfully!",
  "data": {
    "id": "507f1f77bcf86cd799439012"
  }
}
```

**Error Response (422 - Validation)**:
```json
{
  "success": false,
  "message": "All fields are required"
}
```

#### GET /api/contact (Optional - for admin)
**Purpose**: Retrieve all contact messages

**Success Response (200)**:
```json
{
  "success": true,
  "count": 45,
  "data": [...]
}
```

## Frontend Integration Changes

### Files to Update:

1. **/app/frontend/src/pages/Waitlist.jsx**
   - Remove `mockWaitlistSignup` import
   - Update `handleSubmit` to call `POST /api/waitlist`
   - Use `axios` for API calls
   - Handle real API responses and errors

2. **/app/frontend/src/pages/Contact.jsx**
   - Remove `mockContactSubmit` import
   - Update `handleSubmit` to call `POST /api/contact`
   - Use `axios` for API calls
   - Handle real API responses and errors

### API Base URL
- Already configured: `const BACKEND_URL = process.env.REACT_APP_BACKEND_URL`
- All API calls will use: `${BACKEND_URL}/api/endpoint`

## Implementation Steps

1. ✅ Create this contracts document
2. ⏳ Create Pydantic models in backend
3. ⏳ Create MongoDB schemas
4. ⏳ Create API endpoints with error handling
5. ⏳ Update frontend to use real API calls
6. ⏳ Remove mock functions
7. ⏳ Test all endpoints with backend testing agent

## Error Handling

### Backend:
- Validate all input data
- Handle duplicate email entries gracefully
- Return proper HTTP status codes
- Log errors for debugging

### Frontend:
- Display user-friendly error messages
- Handle network errors
- Show loading states during API calls
- Validate form inputs before submission

## Testing Checklist

- [ ] Waitlist signup with valid data
- [ ] Waitlist signup with duplicate email
- [ ] Waitlist signup with invalid email
- [ ] Contact form with valid data
- [ ] Contact form with missing fields
- [ ] Network error handling
- [ ] Loading states work correctly
- [ ] Success messages display properly
