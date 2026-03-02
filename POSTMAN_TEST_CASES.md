# Postman Test Cases - Complete Guide

This document provides comprehensive testing instructions for the Task Tracker API using Postman.

## 📥 Installation

### 1. Import Test Collection

**Option A: Import the JSON file**
1. Open Postman
2. Click **Import** (top left)
3. Select **postman-test-suite.json**
4. Collection will be imported with all tests

**Option B: Manual Setup**
- Create a new collection named "Task Tracker API - Tests"
- Follow test structure below

### 2. Set Up Environment Variables

In Postman, create an environment with these variables:
```
token: (will be filled after login)
userId: (will be filled after register)
teamId: (will be filled after team creation)
taskId: (will be filled after task creation)
commentId: (will be filled after comment creation)
```

## 🧪 Test Categories

### 1. Authentication Tests (6 test cases)

#### **Test 1: Register User**
```
POST http://localhost:3000/api/auth/register

Request Body:
{
  "name": "John Test",
  "email": "john.test@example.com",
  "password": "testpassword123"
}

Expected Tests:
✓ Status code is 201 Created
✓ Response contains success message
✓ User object has required fields (_id, name, email)
✓ Password is not returned
✓ User data matches request
✓ userId is stored in environment
```

#### **Test 2: Register - Duplicate Email Error**
```
POST http://localhost:3000/api/auth/register

Same email as Test 1

Expected Tests:
✓ Status code indicates error (400 or 500)
✓ Response contains error message
✓ Error message mentions duplicate/already registered
```

#### **Test 3: Login User**
```
POST http://localhost:3000/api/auth/login

Request Body:
{
  "email": "john.test@example.com",
  "password": "testpassword123"
}

Expected Tests:
✓ Status code is 200 OK
✓ Response contains JWT token
✓ Token has valid JWT format (3 parts separated by dots)
✓ User object has correct email
✓ Password is not included
✓ Token is stored in environment for subsequent requests
```

#### **Test 4: Login - Invalid Credentials**
```
POST http://localhost:3000/api/auth/login

Request Body:
{
  "email": "john.test@example.com",
  "password": "wrongpassword"
}

Expected Tests:
✓ Status code is 400 or 401
✓ Response contains error message
```

#### **Test 5: Get Profile**
```
GET http://localhost:3000/api/auth/profile
Authorization: Bearer {{token}}

Expected Tests:
✓ Status code is 200 OK
✓ User profile contains required fields (_id, name, email, teams)
✓ Password is not included
✓ Teams is an array
```

#### **Test 6: Get Profile - No Token**
```
GET http://localhost:3000/api/auth/profile
(No Authorization header)

Expected Tests:
✓ Status code is 401 Unauthorized
✓ Response contains error message
```

### 2. Team Tests (5 test cases)

#### **Test 1: Create Team**
```
POST http://localhost:3000/api/teams
Authorization: Bearer {{token}}

Request Body:
{
  "name": "Test Team",
  "description": "Team for testing purposes"
}

Expected Tests:
✓ Status code is 201 Created
✓ Response contains success message
✓ Team object has required fields (_id, name, members)
✓ Team has creator as admin member
✓ teamId is stored in environment
```

#### **Test 2: Get All Teams**
```
GET http://localhost:3000/api/teams
Authorization: Bearer {{token}}

Expected Tests:
✓ Status code is 200 OK
✓ Response contains teams array and total count
✓ Each team has required properties (_id, name, members)
```

#### **Test 3: Get Team By ID**
```
GET http://localhost:3000/api/teams/{{teamId}}
Authorization: Bearer {{token}}

Expected Tests:
✓ Status code is 200 OK
✓ Team ID matches requested ID
✓ Team contains tasks and members arrays
```

#### **Test 4: Update Team**
```
PUT http://localhost:3000/api/teams/{{teamId}}
Authorization: Bearer {{token}}

Request Body:
{
  "name": "Test Team Updated",
  "description": "Updated team description"
}

Expected Tests:
✓ Status code is 200 OK
✓ Updated team data is returned with new name
```

#### **Test 5: Get My Teams**
```
GET http://localhost:3000/api/teams/my-teams
Authorization: Bearer {{token}}

Expected Tests:
✓ Status code is 200 OK
✓ User has at least one team
✓ Total is greater than 0
```

### 3. Task Tests (8 test cases)

#### **Test 1: Create Task**
```
POST http://localhost:3000/api/tasks
Authorization: Bearer {{token}}

Request Body:
{
  "title": "Test Task",
  "description": "This is a test task for verification",
  "dueDate": "2024-12-31",
  "priority": "high",
  "team": "{{teamId}}",
  "tags": ["test", "verification"]
}

Expected Tests:
✓ Status code is 201 Created
✓ Response contains success message
✓ Task has required fields (_id, title, status, priority)
✓ Task status defaults to "open"
✓ Task priority is set correctly to "high"
✓ taskId is stored in environment
```

#### **Test 2: Create Task - Missing Required Fields**
```
POST http://localhost:3000/api/tasks
Authorization: Bearer {{token}}

Request Body:
{
  "description": "Task without title"
}

Expected Tests:
✓ Status code is 400 Bad Request
✓ Response contains error message
```

#### **Test 3: Get All Tasks**
```
GET http://localhost:3000/api/tasks
Authorization: Bearer {{token}}

Expected Tests:
✓ Status code is 200 OK
✓ Response contains tasks array and total count
✓ Each task has required properties (_id, title, status)
```

#### **Test 4: Get Tasks - With Filters**
```
GET http://localhost:3000/api/tasks?status=open&priority=high
Authorization: Bearer {{token}}

Expected Tests:
✓ Status code is 200 OK
✓ All returned tasks have "open" status
✓ All returned tasks have "high" priority
```

#### **Test 5: Get My Tasks**
```
GET http://localhost:3000/api/tasks/my-tasks
Authorization: Bearer {{token}}

Expected Tests:
✓ Status code is 200 OK
✓ Response contains user's tasks array
✓ Total count is present
```

#### **Test 6: Get Task By ID**
```
GET http://localhost:3000/api/tasks/{{taskId}}
Authorization: Bearer {{token}}

Expected Tests:
✓ Status code is 200 OK
✓ Task ID matches requested ID
✓ Task contains comments and attachments arrays
```

#### **Test 7: Update Task**
```
PUT http://localhost:3000/api/tasks/{{taskId}}
Authorization: Bearer {{token}}

Request Body:
{
  "title": "Test Task Updated",
  "status": "in-progress",
  "description": "Updated task description"
}

Expected Tests:
✓ Status code is 200 OK
✓ Response contains success message
✓ Updated task title and status are returned
```

#### **Test 8: Mark Task Complete**
```
PUT http://localhost:3000/api/tasks/{{taskId}}/complete
Authorization: Bearer {{token}}

Expected Tests:
✓ Status code is 200 OK
✓ Task status is marked as "completed"
```

### 4. Comment Tests (6 test cases)

#### **Test 1: Create Comment**
```
POST http://localhost:3000/api/tasks/{{taskId}}/comments
Authorization: Bearer {{token}}

Request Body:
{
  "content": "This is a test comment"
}

Expected Tests:
✓ Status code is 201 Created
✓ Response contains success message
✓ Comment has required fields (_id, content, author, likes)
✓ Comment content matches request
✓ commentId is stored in environment
```

#### **Test 2: Get Task Comments**
```
GET http://localhost:3000/api/tasks/{{taskId}}/comments
Authorization: Bearer {{token}}

Expected Tests:
✓ Status code is 200 OK
✓ Response contains comments array and total count
✓ At least one comment exists
```

#### **Test 3: Like Comment**
```
POST http://localhost:3000/api/tasks/{{taskId}}/comments/{{commentId}}/like
Authorization: Bearer {{token}}

Expected Tests:
✓ Status code is 200 OK
✓ Response contains "Comment liked" message
✓ User is in likes array
✓ Likes array is not empty
```

#### **Test 4: Update Comment**
```
PUT http://localhost:3000/api/tasks/{{taskId}}/comments/{{commentId}}
Authorization: Bearer {{token}}

Request Body:
{
  "content": "Updated test comment"
}

Expected Tests:
✓ Status code is 200 OK
✓ Updated comment content is returned
```

#### **Test 5: Unlike Comment**
```
DELETE http://localhost:3000/api/tasks/{{taskId}}/comments/{{commentId}}/like
Authorization: Bearer {{token}}

Expected Tests:
✓ Status code is 200 OK
✓ Response contains "Comment disliked" message
```

#### **Test 6: Delete Comment**
```
DELETE http://localhost:3000/api/tasks/{{taskId}}/comments/{{commentId}}
Authorization: Bearer {{token}}

Expected Tests:
✓ Status code is 200 OK
✓ Response contains success message
```

### 5. Error Handling Tests (3 test cases)

#### **Test 1: Get Non-Existent Task**
```
GET http://localhost:3000/api/tasks/invalidid12345
Authorization: Bearer {{token}}

Expected Tests:
✓ Status code is 404 Not Found
✓ Error message includes "not found"
```

#### **Test 2: Invalid JWT Token**
```
GET http://localhost:3000/api/auth/profile
Authorization: Bearer invalidtoken123

Expected Tests:
✓ Status code is 401 Unauthorized
✓ Error message indicates invalid/unauthorized
```

#### **Test 3: Missing Authorization Header**
```
GET http://localhost:3000/api/auth/profile
(No Authorization header)

Expected Tests:
✓ Status code is 401 Unauthorized
✓ Error message is returned
```

### 6. Health Check Test (1 test case)

```
GET http://localhost:3000/health

Expected Tests:
✓ Status code is 200 OK
✓ Status value is "ok"
```

## 🚀 Running All Tests

### Method 1: Run Collection
1. Right-click on collection
2. Click **Run**
3. Tests will execute in sequence
4. View results in Collection Runner

### Method 2: Run Individual Request
1. Click on request
2. Click **Send**
3. View test results in bottom panel

### Method 3: Run with Test Report
1. Right-click collection
2. Select **Run**
3. In Collection Runner, click **Run**
4. After completion, view detailed report

## 📊 Test Execution Flow

**Recommended order for manual testing:**

1. **Health Check** - Verify server is running
2. **Register User** - Create test user
3. **Login** - Get authentication token
4. **Get Profile** - Verify user exists
5. **Update Profile** - Test profile update
6. **Create Team** - Create team for tasks
7. **Get Teams** - Verify team creation
8. **Create Task** - Create task in team
9. **Get Tasks** - Verify task creation
10. **Update Task** - Test task update
11. **Create Comment** - Add comment to task
12. **Get Comments** - Verify comment creation
13. **Like Comment** - Test engagement
14. **Mark Task Complete** - Complete the task
15. **Error Tests** - Test error handling

## ✅ Test Results Interpretation

### ✓ All Tests Pass
- API is functioning correctly
- Response structures are valid
- Data types match expectations
- Status codes are appropriate

### ✗ Failed Tests
- Check error messages
- Verify request data
- Ensure authentication token is valid
- Check MongoDB connection

## 🔍 Debugging Failed Tests

### Issue: All requests return 401
**Solution:** 
- Token may be expired
- Login again to get new token
- Check Authorization header format: "Bearer <token>"

### Issue: 404 Not Found
**Solution:**
- Verify ID exists in database
- Check database is running
- Ensure MongoDB has data

### Issue: 400 Bad Request
**Solution:**
- Check request body format
- Verify all required fields are included
- Check data types (dates, arrays, etc.)

### Issue: Tests timeout
**Solution:**
- Ensure MongoDB is running
- Check server is responding (test /health endpoint)
- Increase timeout in Postman settings

## 📈 Coverage Summary

**Total Test Cases: 30+**

| Category | Tests | Coverage |
|----------|-------|----------|
| Authentication | 6 | Register, Login, Profile, Errors |
| Teams | 5 | CRUD, Members, Filters |
| Tasks | 8 | CRUD, Filters, Actions, Errors |
| Comments | 6 | CRUD, Engagement, Errors |
| Error Handling | 3 | 404, 401, Missing Auth |
| Health | 1 | Server Status |

## 🎯 Best Practices

1. **Run sequentially** - Tests depend on previous results
2. **Use environments** - Store variables dynamically
3. **Check responses** - Review actual responses vs expected
4. **Test edge cases** - Try invalid IDs, missing fields
5. **Monitor logs** - Check server logs for errors
6. **Document failures** - Note any unexpected behaviors

## 🚀 Continuous Testing

For CI/CD integration:

```bash
# Via Newman (Postman CLI)
newman run postman-test-suite.json \
  --environment environment.json \
  --reporters cli,json \
  --reporter-json-export results.json
```

## 📝 Notes

- Tests use **Postman Variables** for dynamic data
- Tests validate **response structure and data types**
- Tests check **HTTP status codes**
- Tests ensure **no sensitive data in responses**
- Token based **JWT authentication**

---

**Status**: ✅ Production Ready
**Last Updated**: March 2, 2026
**Version**: 1.0.0
