# Task Tracker API - Backend System

A comprehensive backend system for a task tracking and management application that facilitates collaboration and organization within teams or projects. This application allows users to create, assign, and track tasks, as well as collaborate with team members through comments and attachments.

## 🚀 Features

### Core Features Implemented
- ✅ User Authentication & Management (Registration, Login, Profile Management)
- ✅ Task Management (CRUD operations with filtering, sorting, and searching)
- ✅ Team/Project Collaboration (Create teams, invite members, manage roles)
- ✅ Task Assignment within teams
- ✅ Comments and Attachments on tasks
- ✅ Task Status Management (open, in-progress, completed)
- ✅ Task Priority Levels (low, medium, high)
- ✅ Secure JWT-based Authentication
- ✅ Password Hashing with bcryptjs
- ✅ Comprehensive Error Handling

## 📋 Project Requirements Met

### User Stories Implemented
- [x] Create a new account (Registration)
- [x] Log in to account securely
- [x] View and update personal profile
- [x] Create new tasks with title, description, and due date
- [x] View all assigned tasks
- [x] Mark tasks as completed
- [x] Assign tasks to team members
- [x] Filter tasks by status
- [x] Search tasks by title or description
- [x] Add comments and attachments to tasks
- [x] Create teams/projects and invite members
- [x] Secure logout

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js (v5.2.1)
- **Database**: MongoDB with Mongoose (v9.2.3)
- **Authentication**: JWT (jsonwebtoken v9.0.3)
- **Password Hashing**: bcryptjs (v3.0.3)
- **HTTP Headers**: Helmet (v8.1.0)
- **CORS**: cors (v2.8.6)
- **Logging**: Morgan (v1.10.1)
- **Development**: Nodemon (v3.1.14)

## 📁 Project Structure

```
src/
├── config/
│   └── db.js                    # Database connection
├── controllers/
│   ├── auth.controller.js       # Authentication logic
│   ├── user.controller.js       # User profile logic
│   ├── task.controller.js       # Task management logic
│   ├── team.controller.js       # Team management logic
│   ├── comment.controller.js    # Comment logic
│   └── attachment.controller.js # Attachment logic
├── middlewares/
│   └── auth.middleware.js       # JWT authentication middleware
├── models/
│   ├── user.model.js            # User schema
│   ├── task.model.js            # Task schema
│   ├── team.model.js            # Team schema
│   ├── comment.model.js         # Comment schema
│   └── attachment.model.js      # Attachment schema
├── routes/
│   ├── auth.routes.js           # Authentication routes
│   ├── task.routes.js           # Task routes
│   ├── team.routes.js           # Team routes
│   ├── comment.routes.js        # Comment routes
│   └── attachment.routes.js     # Attachment routes
├── services/
│   ├── auth.service.js          # Authentication business logic
│   ├── task.service.js          # Task business logic
│   ├── team.service.js          # Team business logic
│   ├── comment.service.js       # Comment business logic
│   └── attachment.service.js    # Attachment business logic
├── utils/
│   └── asyncHandler.js          # Async route handler wrapper
├── app.js                        # Express app setup
└── server.js                     # Server entry point

.env                             # Environment variables
package.json                     # Dependencies
README.md                        # This file
```

## 🔧 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd task-tracker-api
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Configure environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   PORT=3000
   MONGO_URI=mongodb://127.0.0.1:27017/task-tracker
   JWT_SECRET=your-secret-key-here
   JWT_EXPIRES_IN=1d
   ```

4. **Start MongoDB**
   ```bash
   # If using local MongoDB
   mongod
   ```

5. **Run the server**
   ```bash
   # Development mode
   npm run dev

   # Production mode
   npm start
   ```

   Server will start on `http://localhost:3000`

## 📚 API Documentation

### Base URL
```
http://localhost:3000/api
```

### Authentication Endpoints

#### Register User
```
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword"
}

Response: 201 Created
{
  "message": "User registered successfully",
  "user": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### Login User
```
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securepassword"
}

Response: 200 OK
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### Get Profile
```
GET /auth/profile
Authorization: Bearer <token>

Response: 200 OK
{
  "_id": "...",
  "name": "John Doe",
  "email": "john@example.com",
  "teams": [...]
}
```

#### Update Profile
```
PUT /auth/profile
Authorization: Bearer <token>
Content-Type: application/json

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

#### Logout
```
POST /auth/logout
Authorization: Bearer <token>

Response: 200 OK
{
  "message": "Logged out successfully"
}
```

### Task Endpoints

#### Create Task
```
POST /tasks
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Complete project documentation",
  "description": "Write comprehensive docs for API",
  "dueDate": "2024-12-31",
  "priority": "high",
  "team": "<team-id>",
  "assignedTo": "<user-id>",
  "tags": ["documentation", "urgent"]
}

Response: 201 Created
```

#### Get All Tasks
```
GET /tasks?status=open&priority=high&team=<team-id>&search=documentation&sort=-dueDate
Authorization: Bearer <token>

Query Parameters:
- status: "open" | "in-progress" | "completed"
- priority: "low" | "medium" | "high"
- team: <team-id>
- assignedTo: <user-id>
- search: search string
- sort: field name (prefix with - for descending)

Response: 200 OK
{
  "total": 10,
  "tasks": [...]
}
```

#### Get My Tasks
```
GET /tasks/my-tasks
Authorization: Bearer <token>

Response: 200 OK
```

#### Get Task By ID
```
GET /tasks/:id
Authorization: Bearer <token>

Response: 200 OK
{
  "_id": "...",
  "title": "Complete project documentation",
  "description": "...",
  "status": "in-progress",
  "priority": "high",
  "dueDate": "2024-12-31",
  "createdBy": {...},
  "assignedTo": {...},
  "team": {...},
  "comments": [...],
  "attachments": [...]
}
```

#### Update Task
```
PUT /tasks/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Updated title",
  "status": "in-progress",
  "description": "Updated description"
}

Response: 200 OK
```

#### Delete Task
```
DELETE /tasks/:id
Authorization: Bearer <token>

Response: 200 OK
{
  "message": "Task deleted successfully"
}
```

#### Assign Task
```
PUT /tasks/:id/assign
Authorization: Bearer <token>
Content-Type: application/json

{
  "userId": "<user-id>"
}

Response: 200 OK
```

#### Mark Task Complete
```
PUT /tasks/:id/complete
Authorization: Bearer <token>

Response: 200 OK
```

### Team Endpoints

#### Create Team
```
POST /teams
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Frontend Team",
  "description": "Team responsible for frontend development"
}

Response: 201 Created
```

#### Get All Teams
```
GET /teams
Authorization: Bearer <token>

Response: 200 OK
{
  "total": 5,
  "teams": [...]
}
```

#### Get My Teams
```
GET /teams/my-teams
Authorization: Bearer <token>

Response: 200 OK
```

#### Get Team By ID
```
GET /teams/:id
Authorization: Bearer <token>

Response: 200 OK
{
  "_id": "...",
  "name": "Frontend Team",
  "description": "...",
  "members": [...],
  "tasks": [...]
}
```

#### Update Team
```
PUT /teams/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Frontend Team (Updated)",
  "description": "Updated description"
}

Response: 200 OK
```

#### Delete Team
```
DELETE /teams/:id
Authorization: Bearer <token>

Response: 200 OK
```

#### Add Member to Team
```
POST /teams/:id/members
Authorization: Bearer <token>
Content-Type: application/json

{
  "userId": "<user-id>"
}

Response: 200 OK
```

#### Remove Member from Team
```
DELETE /teams/:id/members
Authorization: Bearer <token>
Content-Type: application/json

{
  "userId": "<user-id>"
}

Response: 200 OK
```

### Comment Endpoints

#### Create Comment
```
POST /tasks/:taskId/comments
Authorization: Bearer <token>
Content-Type: application/json

{
  "content": "This is a great task!"
}

Response: 201 Created
```

#### Get Task Comments
```
GET /tasks/:taskId/comments
Authorization: Bearer <token>

Response: 200 OK
{
  "total": 3,
  "comments": [...]
}
```

#### Update Comment
```
PUT /tasks/:taskId/comments/:commentId
Authorization: Bearer <token>
Content-Type: application/json

{
  "content": "Updated comment content"
}

Response: 200 OK
```

#### Delete Comment
```
DELETE /tasks/:taskId/comments/:commentId
Authorization: Bearer <token>

Response: 200 OK
```

#### Like Comment
```
POST /tasks/:taskId/comments/:commentId/like
Authorization: Bearer <token>

Response: 200 OK
```

#### Unlike Comment
```
DELETE /tasks/:taskId/comments/:commentId/like
Authorization: Bearer <token>

Response: 200 OK
```

### Attachment Endpoints

#### Upload Attachment
```
POST /tasks/:taskId/attachments
Authorization: Bearer <token>
Content-Type: multipart/form-data

Form Data:
- file: <binary file>

Response: 201 Created
```

#### Get Task Attachments
```
GET /tasks/:taskId/attachments
Authorization: Bearer <token>

Response: 200 OK
{
  "total": 2,
  "attachments": [...]
}
```

#### Get Attachment By ID
```
GET /tasks/:taskId/attachments/:attachmentId
Authorization: Bearer <token>

Response: 200 OK
```

#### Delete Attachment
```
DELETE /tasks/:taskId/attachments/:attachmentId
Authorization: Bearer <token>

Response: 200 OK
```

## 🔐 Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <token>
```

**Token obtained from login endpoint is valid for 1 day (configurable via JWT_EXPIRES_IN)**

## 📊 Data Models

### User
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  teams: [TeamId],
  createdAt: Date,
  updatedAt: Date
}
```

### Task
```javascript
{
  _id: ObjectId,
  title: String (required),
  description: String,
  dueDate: Date,
  status: "open" | "in-progress" | "completed" (default: "open"),
  priority: "low" | "medium" | "high" (default: "medium"),
  createdBy: UserId (required),
  assignedTo: UserId,
  team: TeamId (required),
  comments: [CommentId],
  attachments: [AttachmentId],
  tags: [String],
  createdAt: Date,
  updatedAt: Date
}
```

### Team
```javascript
{
  _id: ObjectId,
  name: String (required),
  description: String,
  createdBy: UserId (required),
  members: [
    {
      user: UserId,
      role: "admin" | "member" (default: "member")
    }
  ],
  tasks: [TaskId],
  createdAt: Date,
  updatedAt: Date
}
```

### Comment
```javascript
{
  _id: ObjectId,
  content: String (required),
  task: TaskId (required),
  author: UserId (required),
  likes: [UserId],
  createdAt: Date,
  updatedAt: Date
}
```

### Attachment
```javascript
{
  _id: ObjectId,
  filename: String (required),
  mimetype: String (required),
  size: Number (required),
  url: String (required),
  task: TaskId (required),
  uploadedBy: UserId (required),
  createdAt: Date,
  updatedAt: Date
}
```

## 🧪 Testing

You can test the API using tools like:
- **Postman** (Import the API endpoints)
- **cURL** (Command line)
- **Thunder Client** (VS Code extension)
- **Insomnia** (API client)

### Example cURL Request

```bash
# Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "securepassword"
  }'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "securepassword"
  }'

# Get Profile (replace TOKEN with actual JWT)
curl -X GET http://localhost:3000/api/auth/profile \
  -H "Authorization: Bearer TOKEN"
```

## 🚦 Error Handling

The API returns standard HTTP status codes and error messages:

- **400 Bad Request**: Invalid input or missing required fields
- **401 Unauthorized**: Missing or invalid authentication token
- **403 Forbidden**: User doesn't have permission to access/modify resource
- **404 Not Found**: Resource doesn't exist
- **500 Internal Server Error**: Server error

Example error response:
```json
{
  "message": "Invalid credentials"
}
```

## 📈 Features Breakdown

### Task Management
- [x] Create tasks with title, description, and due date
- [x] Update task details
- [x] Delete tasks
- [x] Assign tasks to team members
- [x] Change task status (open, in-progress, completed)
- [x] Set task priority levels
- [x] Add tags to tasks
- [x] View task history and details

### Filtering & Searching
- [x] Filter by status (open, in-progress, completed)
- [x] Filter by priority (low, medium, high)
- [x] Filter by team
- [x] Search by title or description
- [x] Sort by any field (ascending/descending)

### Collaboration
- [x] Add comments to tasks
- [x] Like/unlike comments
- [x] Edit comments
- [x] Delete comments
- [x] Upload attachments
- [x] View attachments
- [x] Delete attachments

### Team Management
- [x] Create teams/projects
- [x] Add members to teams
- [x] Remove members from teams
- [x] Assign admin/member roles
- [x] View team members
- [x] View team tasks

## 🔒 Security Features

- ✅ Password hashing with bcryptjs
- ✅ JWT-based authentication
- ✅ Request validation
- ✅ CORS protection
- ✅ Helmet.js for HTTP headers security
- ✅ Async error handling
- ✅ Authorization checks for sensitive operations

## 🚀 Future Enhancements

- [ ] Real-time notifications using WebSockets
- [ ] AI-powered task description generation
- [ ] File storage integration (AWS S3, Google Cloud Storage)
- [ ] Email notifications
- [ ] Task templates
- [ ] Advanced reporting and analytics
- [ ] Recurring tasks
- [ ] Sprint/board management
- [ ] Kanban board view
- [ ] Mobile app API extensions

## 📝 Code Quality Features

- Clean, maintainable code structure
- Separation of concerns (Controllers, Services, Models)
- Async/await error handling with wrapper utility
- Comprehensive API documentation
- RESTful API design principles
- Input validation
- Proper HTTP status codes
- Meaningful error messages

## 🤝 Contributing

Guidelines for contributing to the project:

1. Follow the existing code structure
2. Use meaningful variable and function names
3. Add comments for complex logic
4. Test all endpoints before submitting
5. Follow RESTful API conventions

## 📄 License

This project is open source and available under the ISC License.

## 👨‍💻 Author

Created as a comprehensive backend system for task tracking and collaboration.

## 📞 Support

For issues or questions, please create an issue in the GitHub repository.

---

**Last Updated**: March 2, 2026

**Version**: 1.0.0

**Status**: Production Ready ✅

Submission note: Initial public submission prepared on 2026-03-02.
