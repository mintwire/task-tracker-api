# Task Tracker API - Development Guide

## Overview

This document provides information for developers who want to understand or contribute to the Task Tracker API codebase.

## Architecture

### MVC Pattern with Services

The application follows a modified MVC (Model-View-Controller) pattern with a separate services layer:

```
Routes → Controllers → Services → Models → Database
         ↓
      Middleware
```

### Folder Structure Logic

- **Models**: Define MongoDB schemas using Mongoose
- **Services**: Contain business logic and database queries
- **Controllers**: Handle HTTP requests and responses
- **Routes**: Define API endpoints and map to controllers
- **Middlewares**: Process requests (authentication, validation, etc.)
- **Utils**: Reusable utilities and helpers
- **Config**: Configuration files (database connection)

## Key Features Implemented

### 1. Authentication (auth.middleware.js, auth.controller.js)
- JWT-based authentication
- Password hashing with bcryptjs
- Type: Stateless (tokens not stored in database)

### 2. Error Handling (asyncHandler.js)
- Wrapper for async route handlers
- Centralizes error handling
- Prevents unhandled promise rejections

### 3. Task Management (task.service.js, task.controller.js)
- Full CRUD operations
- Advanced filtering and sorting
- Search by title or description
- Task status tracking (open, in-progress, completed)
- Priority levels (low, medium, high)

### 4. Team Collaboration (team.service.js, team.controller.js)
- Create teams and manage members
- Role-based access (admin, member)
- Team-based task organization

### 5. Comments & Attachments
- Comment system with like functionality
- Attachment management for tasks
- Track author and upload information

## Database Schema Relationships

```
User
  ├── teams (Team[])
  └── (as createdBy/assignedTo in Task, Comment, Attachment)

Team
  ├── members (User[] with roles)
  ├── tasks (Task[])
  └── createdBy (User)

Task
  ├── createdBy (User)
  ├── assignedTo (User)
  ├── team (Team)
  ├── comments (Comment[])
  └── attachments (Attachment[])

Comment
  ├── task (Task)
  ├── author (User)
  └── likes (User[])

Attachment
  ├── task (Task)
  └── uploadedBy (User)
```

## Code Quality Standards

### 1. Naming Conventions
- **Variables**: camelCase (e.g., `taskId`, `teamName`)
- **Functions**: camelCase (e.g., `createTask()`, `getTeamById()`)
- **Classes/Models**: PascalCase (e.g., `Task`, `Comment`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `JWT_SECRET`)

### 2. Code Organization
- One model per file
- One service per entity
- One controller per resource
- Group related routes

### 3. Error Handling
- Use meaningful error messages
- Include HTTP status codes
- Populate error objects with context

### 4. Documentation
- Comments for complex logic
- JSDoc for functions
- Clear endpoint descriptions

## Adding New Features

### Step 1: Define the Model
Create a new file in `src/models/`:

```javascript
import mongoose from "mongoose"

const newSchema = new mongoose.Schema({
  // Define fields
}, { timestamps: true })

export default mongoose.model("NewEntity", newSchema)
```

### Step 2: Create Services
Create a new file in `src/services/`:

```javascript
import NewEntity from "../models/new.model.js"

export const createNewEntity = async (data) => {
  const entity = await NewEntity.create(data)
  return entity
}

export const getNewEntityById = async (id) => {
  return await NewEntity.findById(id)
}

// ... more service functions
```

### Step 3: Create Controller
Create a new file in `src/controllers/`:

```javascript
import * as newService from "../services/new.service.js"

export const create = async (req, res) => {
  const entity = await newService.createNewEntity(req.body)
  res.status(201).json({ message: "Created successfully", entity })
}

export const getById = async (req, res) => {
  const entity = await newService.getNewEntityById(req.params.id)
  if (!entity) {
    return res.status(404).json({ message: "Not found" })
  }
  res.json(entity)
}

// ... more controller functions
```

### Step 4: Create Routes
Create a new file in `src/routes/`:

```javascript
import express from "express"
import * as newController from "../controllers/new.controller.js"
import { protect } from "../middlewares/auth.middleware.js"
import { asyncHandler } from "../utils/asyncHandler.js"

const router = express.Router()

router.use(protect) // Applied to all routes

router.post("/", asyncHandler(newController.create))
router.get("/:id", asyncHandler(newController.getById))

export default router
```

### Step 5: Register Routes
Add to `src/app.js`:

```javascript
import newRoutes from './routes/new.routes.js'

// ... other routes
app.use("/api/new-entity", newRoutes)
```

## Common Patterns

### 1. Validation
```javascript
if (!title || !team) {
  return res.status(400).json({ message: "Title and team are required" })
}
```

### 2. Authorization Check
```javascript
if (task.createdBy.toString() !== req.user._id.toString()) {
  return res.status(403).json({ message: "Not authorized" })
}
```

### 3. Populating Related Data
```javascript
const task = await Task.findById(id)
  .populate("createdBy", "name email")
  .populate("assignedTo", "name email")
  .populate({
    path: "comments",
    populate: { path: "author", select: "name email" }
  })
```

### 4. Advanced Querying
```javascript
const query = Task.find()

if (filters.status) query.where("status").equals(filters.status)
if (filters.search) {
  query.or([
    { title: { $regex: filters.search, $options: "i" } },
    { description: { $regex: filters.search, $options: "i" } }
  ])
}

const tasks = await query.sort({ createdAt: -1 }).exec()
```

## Testing Considerations

### Unit Testing (Future Enhancement)
- Test each service function independently
- Mock database interactions
- Test edge cases and error scenarios

### Integration Testing (Future Enhancement)
- Test complete workflows
- Test database transactions
- Test API endpoint flows

### Current Manual Testing
- Use Postman collection provided
- Test all CRUD operations
- Test filtering and sorting
- Test authorization

## Performance Optimization Tips

1. **Indexing**: Add MongoDB indexes for frequently queried fields
   ```javascript
   email: { type: String, required: true, unique: true, index: true }
   ```

2. **Projection**: Limit fields returned
   ```javascript
   .select("name email -password")
   ```

3. **Pagination**: Implement for large datasets
   ```javascript
   const skip = (page - 1) * limit
   query.skip(skip).limit(limit)
   ```

4. **Caching**: Cache frequently accessed data
   - Consider Redis for token blacklisting
   - Cache user permissions

## Security Enhancements

1. **Input Validation**: Use libraries like `joi` or `yup`
2. **Rate Limiting**: Implement with `express-rate-limit`
3. **HTTPS**: Always use in production
4. **CORS**: Configure properly for your frontend domain
5. **MongoDB Injection**: Use Mongoose validation
6. **XSS Protection**: Helmet already includes this
7. **SQL Injection**: MongoDB is not vulnerable to SQL injection

## Environment Configuration

The `.env` file contains:
- `PORT`: Server port (default: 3000)
- `MONGO_URI`: MongoDB connection string
- `JWT_SECRET`: Secret for signing tokens
- `JWT_EXPIRES_IN`: Token expiration time (default: 1d)

### Production Setup
1. Use environment-specific `.env` files
2. Never commit `.env` to version control
3. Use strong `JWT_SECRET`
4. Use MongoDB Atlas for hosted database
5. Enable MongoDB authentication

## Debugging Tips

### Enable Detailed Logging
Modify `src/app.js`:
```javascript
app.use(morgan('detailed')) // For more verbose logging
```

### MongoDB Query Logging
```javascript
mongoose.set('debug', true)
```

### Console Logging
```javascript
console.log('Variable:', variable)
console.error('Error:', error)
```

## Common Issues & Solutions

### Issue: "JWT_SECRET is undefined"
**Solution**: Check `.env` file exists and has `JWT_SECRET` defined

### Issue: "MongoDB connection failed"
**Solution**: Verify MongoDB is running and connection string is correct

### Issue: "Cannot find module"
**Solution**: Run `npm install` and check import paths

### Issue: "Token is invalid"
**Solution**: Ensure token is sent with "Bearer " prefix in auth header

## Next Steps

1. Implement unit tests using Jest
2. Add input validation with Joi
3. Implement pagination
4. Add real file upload (AWS S3)
5. Implement WebSocket for real-time updates
6. Add email notifications
7. Implement rate limiting
8. Create CI/CD pipeline with GitHub Actions

## Resources

- [Express.js Documentation](https://expressjs.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [JWT.io](https://jwt.io/)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)

## Contributing

When contributing:
1. Follow the existing code style
2. Add comments for complex logic
3. Test your changes
4. Update documentation
5. Create descriptive commit messages
