# Task Tracker API - Quick Start Guide

Get the application running in 5 minutes!

## Prerequisites

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** - [Download](https://www.mongodb.com/try/download/community) or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (free)
- **Postman** or similar API testing tool - [Download](https://www.postman.com/downloads/)

## Installation (2 minutes)

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
Copy/paste this into `.env` file (already has defaults):
```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/task-tracker
JWT_SECRET=EHuBnagRApY8Cdy4hqBRBpYmxAyEJh6Md21inwjU5Ug
JWT_EXPIRES_IN=1d
```

**For MongoDB Atlas:**
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/task-tracker
```

### 3. Start MongoDB
```bash
# If using local MongoDB
mongod

# Or, use MongoDB Atlas (cloud)
```

### 4. Start Server
```bash
npm run dev
```

Server running at: `http://localhost:3000`

## First Request (1 minute)

### Register User
```bash
POST http://localhost:3000/api/auth/register

Body:
{
  "name": "Your Name",
  "email": "your@email.com",
  "password": "password123"
}
```

### Login
```bash
POST http://localhost:3000/api/auth/login

Body:
{
  "email": "your@email.com",
  "password": "password123"
}

Copy the "token" from response
```

### Get Profile
```bash
GET http://localhost:3000/api/auth/profile
Authorization: Bearer <paste-token-here>
```

You're done! 🎉

## Next Steps

1. **Review** the [README.md](README.md) for full API documentation
2. **Explore** endpoints using the [Postman Collection](postman-collection.json)
3. **Follow** the [Testing Guide](API_TESTING_GUIDE.md) for comprehensive testing
4. **Learn** the [Development Guide](DEVELOPMENT.md) for architecture details

## Useful Commands

```bash
# Start development server
npm run dev

# Start production server
npm start

# Install new packages
npm install <package-name>

# Check server health
curl http://localhost:3000/health
```

## Quick API Overview

| Feature | Endpoint | Method |
|---------|----------|--------|
| Register | `/api/auth/register` | POST |
| Login | `/api/auth/login` | POST |
| Create Task | `/api/tasks` | POST |
| Get Tasks | `/api/tasks` | GET |
| Create Team | `/api/teams` | POST |
| Add Comments | `/api/tasks/:id/comments` | POST |

## Common Issues

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: Start MongoDB service
```bash
mongod
```

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::3000
```
**Solution**: Change PORT in `.env` or kill process using port 3000

### Invalid Token
```
Error: Invalid token
```
**Solution**: Make sure token is complete and has "Bearer " prefix

## File Structure

```
task-tracker-api/
├── src/
│   ├── models/          ← Database schemas
│   ├── controllers/     ← Request handlers
│   ├── services/        ← Business logic
│   ├── routes/          ← API endpoints
│   ├── middlewares/     ← Authentication, validation
│   ├── utils/           ← Helper functions
│   ├── config/          ← Configuration
│   ├── app.js           ← Express app
│   └── server.js        ← Server entry point
├── .env                 ← Environment variables
├── package.json         ← Dependencies
├── README.md            ← Full documentation
├── API_TESTING_GUIDE.md ← Testing instructions
├── DEVELOPMENT.md       ← Developer guide
└── QUICK_START.md       ← This file
```

## Key Endpoints

### Authentication
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Get JWT token
- `GET /api/auth/profile` - View profile
- `PUT /api/auth/profile` - Update profile
- `POST /api/auth/logout` - Logout

### Tasks
- `POST /api/tasks` - Create task
- `GET /api/tasks` - List tasks (with filters)
- `GET /api/tasks/my-tasks` - Your tasks
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `PUT /api/tasks/:id/assign` - Assign to user
- `PUT /api/tasks/:id/complete` - Mark complete

### Teams
- `POST /api/teams` - Create team
- `GET /api/teams` - List teams
- `POST /api/teams/:id/members` - Add member
- `DELETE /api/teams/:id/members` - Remove member

### Comments
- `POST /api/tasks/:id/comments` - Add comment
- `GET /api/tasks/:id/comments` - Get comments
- `POST /api/tasks/:id/comments/:cid/like` - Like comment

## Features Included

✅ User authentication with JWT
✅ Task management (CRUD)
✅ Team collaboration
✅ Comments & engagement
✅ Advanced filtering & search
✅ Task assignment
✅ Status tracking
✅ Priority levels
✅ Password hashing
✅ Error handling

## Tips

1. **Use Postman** - Import `postman-collection.json`
2. **Save Variables** - Store token, userId, teamId in Postman
3. **Test Filters** - Try `?status=open&priority=high`
4. **Check Logs** - Terminal shows request details with Morgan
5. **Read Errors** - API returns helpful error messages

## Deployment (Optional)

### Heroku
1. Create Heroku account
2. Install Heroku CLI
3. Run `heroku create` and `git push heroku main`

### Railway/Render
1. Connect GitHub repository
2. Set environment variables
3. Deploy with one click

## Support

- Check [README.md](README.md) for detailed API docs
- Review [API_TESTING_GUIDE.md](API_TESTING_GUIDE.md) for testing
- Study [DEVELOPMENT.md](DEVELOPMENT.md) for architecture

## What's Next?

1. ✅ API is running
2. ⏭️ Create your first task
3. ⏭️ Invite team members
4. ⏭️ Add comments and collaborate
5. ⏭️ Deploy to production

Enjoy! 🚀
