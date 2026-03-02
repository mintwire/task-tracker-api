# Task Tracker API - Testing Guide

This guide will help you test all endpoints of the Task Tracker API.

## Prerequisites

1. MongoDB running locally or on Atlas
2. Postman, cURL, or similar API testing tool
3. Node.js server running with `npm run dev`

## Step-by-Step Testing Guide

### 1. Start the Server

```bash
npm run dev
```

Server should start on `http://localhost:3000`

### 2. Health Check

Test if the server is running:

```bash
GET http://localhost:3000/health

Response: 200 OK
{
  "status": "ok"
}
```

### 3. User Registration & Authentication

#### Register a New User

```bash
POST http://localhost:3000/api/auth/register
Content-Type: application/json

Body:
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Response: 201 Created
{
  "message": "User registered successfully",
  "user": {
    "_id": "user-id-1",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### Login

```bash
POST http://localhost:3000/api/auth/login
Content-Type: application/json

Body:
{
  "email": "john@example.com",
  "password": "password123"
}

Response: 200 OK
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "_id": "user-id-1",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Save the token from the response. You'll use it for all subsequent requests.**

#### Get Profile

```bash
GET http://localhost:3000/api/auth/profile
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...

Response: 200 OK
{
  "_id": "user-id-1",
  "name": "John Doe",
  "email": "john@example.com",
  "teams": []
}
```

#### Update Profile

```bash
PUT http://localhost:3000/api/auth/profile
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
Content-Type: application/json

Body:
{
  "name": "Jane Doe",
  "email": "jane@example.com"
}

Response: 200 OK
{
  "message": "Profile updated successfully",
  "user": {...}
}
```

### 4. Team Management

#### Create a Team

```bash
POST http://localhost:3000/api/teams
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
Content-Type: application/json

Body:
{
  "name": "Frontend Team",
  "description": "Team for frontend development"
}

Response: 201 Created
{
  "message": "Team created successfully",
  "team": {
    "_id": "team-id-1",
    "name": "Frontend Team",
    "description": "Team for frontend development",
    "members": [
      {
        "user": {...},
        "role": "admin"
      }
    ]
  }
}
```

**Save the team ID (team-id-1) for creating tasks.**

#### Get My Teams

```bash
GET http://localhost:3000/api/teams/my-teams
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...

Response: 200 OK
{
  "total": 1,
  "teams": [...]
}
```

#### Get Team By ID

```bash
GET http://localhost:3000/api/teams/team-id-1
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...

Response: 200 OK
{
  "_id": "team-id-1",
  "name": "Frontend Team",
  "members": [...],
  "tasks": [...]
}
```

### 5. Task Management

#### Create a Task

```bash
POST http://localhost:3000/api/tasks
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
Content-Type: application/json

Body:
{
  "title": "Build login page",
  "description": "Create a responsive login page with form validation",
  "dueDate": "2024-12-25",
  "priority": "high",
  "team": "team-id-1",
  "tags": ["frontend", "urgent"]
}

Response: 201 Created
{
  "message": "Task created successfully",
  "task": {
    "_id": "task-id-1",
    "title": "Build login page",
    "description": "Create a responsive login page with form validation",
    "status": "open",
    "priority": "high",
    "dueDate": "2024-12-25",
    "createdBy": {...},
    "team": {...},
    "tags": ["frontend", "urgent"]
  }
}
```

**Save the task ID (task-id-1) for further operations.**

#### Get All Tasks with Filters

```bash
GET http://localhost:3000/api/tasks?status=open&priority=high&sort=-dueDate
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...

Query Parameters:
- status: "open" | "in-progress" | "completed"
- priority: "low" | "medium" | "high"
- search: search by title or description
- sort: field name (prefix with - for descending)

Response: 200 OK
{
  "total": 1,
  "tasks": [...]
}
```

#### Get My Tasks

```bash
GET http://localhost:3000/api/tasks/my-tasks
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...

Response: 200 OK
{
  "total": 1,
  "tasks": [...]
}
```

#### Get Task By ID

```bash
GET http://localhost:3000/api/tasks/task-id-1
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...

Response: 200 OK
{
  "_id": "task-id-1",
  "title": "Build login page",
  "comments": [],
  "attachments": []
}
```

#### Update Task

```bash
PUT http://localhost:3000/api/tasks/task-id-1
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
Content-Type: application/json

Body:
{
  "title": "Build login and registration page",
  "description": "Create responsive login and registration pages",
  "status": "in-progress",
  "priority": "high"
}

Response: 200 OK
{
  "message": "Task updated successfully",
  "task": {...}
}
```

#### Mark Task Complete

```bash
PUT http://localhost:3000/api/tasks/task-id-1/complete
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...

Response: 200 OK
{
  "message": "Task marked as completed",
  "task": {
    "status": "completed",
    ...
  }
}
```

#### Assign Task to User

```bash
PUT http://localhost:3000/api/tasks/task-id-1/assign
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
Content-Type: application/json

Body:
{
  "userId": "user-id-2"
}

Response: 200 OK
{
  "message": "Task assigned successfully",
  "task": {
    "assignedTo": {...},
    ...
  }
}
```

### 6. Comments

#### Create Comment

```bash
POST http://localhost:3000/api/tasks/task-id-1/comments
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
Content-Type: application/json

Body:
{
  "content": "Great task! I'll start working on it."
}

Response: 201 Created
{
  "message": "Comment created successfully",
  "comment": {
    "_id": "comment-id-1",
    "content": "Great task! I'll start working on it.",
    "author": {...},
    "likes": []
  }
}
```

**Save comment ID for further operations.**

#### Get Task Comments

```bash
GET http://localhost:3000/api/tasks/task-id-1/comments
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...

Response: 200 OK
{
  "total": 1,
  "comments": [...]
}
```

#### Like Comment

```bash
POST http://localhost:3000/api/tasks/task-id-1/comments/comment-id-1/like
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...

Response: 200 OK
{
  "message": "Comment liked",
  "comment": {
    "likes": ["user-id-1", ...]
  }
}
```

#### Update Comment

```bash
PUT http://localhost:3000/api/tasks/task-id-1/comments/comment-id-1
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
Content-Type: application/json

Body:
{
  "content": "Updated comment content"
}

Response: 200 OK
```

#### Delete Comment

```bash
DELETE http://localhost:3000/api/tasks/task-id-1/comments/comment-id-1
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...

Response: 200 OK
{
  "message": "Comment deleted successfully"
}
```

## Testing Workflow

Here's a recommended workflow to comprehensively test the API:

1. **Register** a user
2. **Login** and save the JWT token
3. **Get Profile** to verify user creation
4. **Create Team** for task organization
5. **Create Tasks** within the team
6. **Get Tasks** with various filters
7. **Update Task** and mark complete
8. **Add Comments** to collaborate
9. **Like Comments** to show engagement
10. **Logout** when done

## Common Error Responses

### 400 Bad Request
```json
{
  "message": "Title and team are required"
}
```

### 401 Unauthorized
```json
{
  "message": "Invalid token"
}
```

### 404 Not Found
```json
{
  "message": "Task not found"
}
```

### 403 Forbidden
```json
{
  "message": "Not authorized to update this task"
}
```

## Tips for Testing

1. **Use Postman Environment Variables** to store token, userId, teamId, taskId for easier testing
2. **Save Response Values** to variables for chaining requests
3. **Test Error Cases** with invalid tokens, missing fields, wrong IDs
4. **Test Authorization** to ensure users can't modify others' tasks
5. **Verify Timestamps** to ensure createdAt and updatedAt are working
6. **Check Relationships** to ensure populate is working correctly

## Notes

- JWT tokens expire in 1 day
- Passwords are hashed using bcryptjs
- All requests require Authorization header except for health check
- Timestamps are in ISO 8601 format
- MongoDB ObjectIds are used for all entity IDs
