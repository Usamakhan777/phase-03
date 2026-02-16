# PHASE 3 Backend - Quick Start Guide

## Prerequisites
- Node.js >= 16
- MongoDB (local or Atlas)
- Postman (optional, for API testing)

## Quick Setup (5 minutes)

### Step 1: Install Dependencies
```bash
cd backend
npm install
```

### Step 2: Configure Environment
```bash
# Copy example .env
cp .env.example .env

# Edit .env with your MongoDB URI
nano .env
```

### Step 3: Start MongoDB
```bash
# Option A: Local MongoDB
mongod

# Option B: Docker
docker run -d -p 27017:27017 --name mongo mongo:latest
```

### Step 4: Start the Server
```bash
# Development mode (auto-reload)
npm run dev

# OR Production mode
npm start
```

Output should show:
```
[DATABASE] Connecting to MongoDB at mongodb://localhost:27017/phase3-todo...
[DATABASE] MongoDB connected successfully
[SERVER] Running on http://localhost:5000
[SERVER] Environment: development
```

## Testing the API

### 1. Check Server Health
```bash
curl http://localhost:5000/api/health
```

### 2. Create an Account
```bash
curl -X POST http://localhost:5000/api/users/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Test1234",
    "firstName": "Test",
    "lastName": "User"
  }'
```

Save the returned `token` for next requests.

### 3. Create a Todo
```bash
export TOKEN="your_token_here"

curl -X POST http://localhost:5000/api/todos \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Learn Phase 3",
    "description": "Implement advanced features",
    "priority": "high",
    "tags": ["learning", "backend"]
  }'
```

### 4. Get Todos with Filters
```bash
# Get all high priority todos
curl "http://localhost:5000/api/todos?priority=high" \
  -H "Authorization: Bearer $TOKEN"

# Get pending todos sorted by due date
curl "http://localhost:5000/api/todos?completed=false&sortBy=dueDate&sortOrder=asc" \
  -H "Authorization: Bearer $TOKEN"

# Search for specific todo
curl "http://localhost:5000/api/todos?search=Phase" \
  -H "Authorization: Bearer $TOKEN"
```

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.js             # MongoDB connection
│   ├── controllers/
│   │   ├── UserController.js       # User authentication logic
│   │   └── TodoController.js       # Todo CRUD operations
│   ├── middleware/
│   │   ├── auth.js                 # JWT authentication
│   │   ├── errorHandler.js         # Error handling
│   │   └── validation.js           # Request validation
│   ├── models/
│   │   ├── User.js                 # User schema
│   │   └── Todo.js                 # Todo schema with Phase 3 fields
│   ├── routes/
│   │   ├── userRoutes.js           # User endpoints
│   │   └── todoRoutes.js           # Todo endpoints
│   ├── services/
│   │   ├── UserService.js          # User business logic
│   │   └── TodoService.js          # Todo business logic with filtering
│   ├── validators/
│   │   └── index.js                # Joi validation schemas
│   └── index.js                    # Server entry point
├── .env.example                    # Environment variables template
├── package.json                    # Dependencies
└── API_DOCUMENTATION.md            # Complete API reference
```

## Key Features

### 1. Advanced Todo Fields
- **priority**: low, medium, high
- **dueDate**: ISO date string
- **tags**: Array of string labels
- **isArchived**: Boolean for soft delete

### 2. Powerful Filtering
```bash
# Filter by priority
?priority=high

# Filter by completion status
?completed=false

# Filter by date range
?dueDateFrom=2024-02-01&dueDateTo=2024-02-29

# Filter by tags (comma-separated)
?tags=work,important

# Full-text search
?search=meeting
```

### 3. Smart Sorting
```bash
# Sort by due date ascending
?sortBy=dueDate&sortOrder=asc

# Sort by priority descending
?sortBy=priority&sortOrder=desc
```

### 4. Pagination
```bash
# Get page 2 with 20 items per page
?page=2&limit=20

# Response includes:
# - totalTodos: total count
# - currentPage: page number
# - totalPages: total pages
```

### 5. Soft Delete with Archive
```bash
# Archive a todo (soft delete)
PATCH /api/todos/{id}/archive

# Restore archived todo
PATCH /api/todos/{id}/restore

# Get archived todos
GET /api/todos/archived

# Permanently delete
DELETE /api/todos/{id}
```

## API Endpoints Summary

### User Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/users/signup | Create account |
| POST | /api/users/login | Login to account |
| GET | /api/users/me | Get current user |

### Todo Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/todos | Get todos (with filters/sort/pagination) |
| POST | /api/todos | Create new todo |
| GET | /api/todos/:id | Get single todo |
| PUT | /api/todos/:id | Update todo |
| PATCH | /api/todos/:id/archive | Archive todo |
| PATCH | /api/todos/:id/restore | Restore todo |
| DELETE | /api/todos/:id | Delete permanently |
| GET | /api/todos/archived | Get archived todos |
| DELETE | /api/todos/archived/all | Delete all archived |

## Validation Examples

### Creating a Todo
```json
{
  "title": "Complete project",           // Required, string
  "description": "Implementation tasks",  // Optional, string
  "priority": "high",                    // Optional: low/medium/high
  "dueDate": "2024-02-28T23:59:59Z",    // Optional, ISO date
  "tags": ["work", "backend"]            // Optional, array of strings
}
```

Error if missing title:
```json
{
  "success": false,
  "message": "Validation error",
  "errors": [
    {
      "field": "title",
      "message": "\"title\" is required"
    }
  ]
}
```

## Common Issues

### MongoDB Connection Failed
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: Start MongoDB or check MONGODB_URI in .env

### Invalid Token
```
Error: Invalid token
```
**Solution**: 
1. Get token from signup or login
2. Include in Authorization header: `Bearer {token}`
3. Tokens expire after 7 days (configure in .env)

### Port Already in Use
```
Error: listen EADDRINUSE :::5000
```
**Solution**: 
1. Change PORT in .env
2. OR kill process on port 5000: `lsof -ti:5000 | xargs kill -9`

## Environment Variables

Create `.env` file:
```env
# Server
NODE_ENV=development
PORT=5000

# Database
MONGODB_URI=mongodb://localhost:27017/phase3-todo

# Authentication
JWT_SECRET=your_super_secret_key_change_in_production
JWT_EXPIRY=7d

# CORS
CORS_ORIGIN=http://localhost:3000
```

## Deployment Checklist

- [ ] Change JWT_SECRET to a strong random value
- [ ] Use managed MongoDB (Atlas, AWS, etc.)
- [ ] Set NODE_ENV=production
- [ ] Configure CORS_ORIGIN for your domain
- [ ] Enable HTTPS/TLS
- [ ] Set up monitoring and logging
- [ ] Configure rate limiting
- [ ] Test all endpoints before deployment

## File Descriptions

| File | Purpose |
|------|---------|
| `src/models/User.js` | MongoDB User schema with password hashing |
| `src/models/Todo.js` | MongoDB Todo schema with Phase 3 fields |
| `src/controllers/UserController.js` | Handle auth requests |
| `src/controllers/TodoController.js` | Handle todo CRUD |
| `src/services/UserService.js` | User business logic |
| `src/services/TodoService.js` | Todo logic with filtering/sorting |
| `src/middleware/auth.js` | JWT verification |
| `src/middleware/errorHandler.js` | Error handling |
| `src/middleware/validation.js` | Request validation |
| `src/validators/index.js` | Joi validation schemas |
| `src/routes/userRoutes.js` | User API routes |
| `src/routes/todoRoutes.js` | Todo API routes |
| `src/config/database.js` | MongoDB connection |
| `src/index.js` | Express server setup |

## Next Steps

1. ✅ Install dependencies
2. ✅ Configure .env
3. ✅ Start MongoDB
4. ✅ Run server
5. ✅ Test with cURL or Postman
6. ✅ Read API_DOCUMENTATION.md for detailed endpoints
7. ✅ Deploy to production

## Getting Help

- Read `API_DOCUMENTATION.md` for complete API reference
- Check error messages in console for debugging
- Validate requests match Joi schemas
- Ensure JWT token is included for protected routes

---

**Ready to go!** 🚀

Start server with: `npm run dev`
