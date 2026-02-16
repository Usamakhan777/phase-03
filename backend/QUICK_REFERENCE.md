# 🚀 Phase 3 - Quick Reference Guide

## 📌 Files at a Glance

### Essential Startup Files
- **`backend/package.json`** - Dependencies & scripts
- **`backend/.env.example`** - Environment template (copy to `.env`)
- **`backend/src/index.js`** - Server entry point

### Models (Data Structure)
- **`backend/src/models/User.js`** - User schema with auth
- **`backend/src/models/Todo.js`** - Todo schema with Phase 3 fields

### Business Logic (Services)
- **`backend/src/services/UserService.js`** - Auth logic & token generation
- **`backend/src/services/TodoService.js`** - Todo CRUD with filtering/sorting

### Request Handlers (Controllers)
- **`backend/src/controllers/UserController.js`** - Signup/Login/GetMe
- **`backend/src/controllers/TodoController.js`** - All todo operations

### API Routes
- **`backend/src/routes/userRoutes.js`** - User endpoints
- **`backend/src/routes/todoRoutes.js`** - Todo endpoints

### Middleware & Validation
- **`backend/src/middleware/auth.js`** - JWT verification
- **`backend/src/middleware/errorHandler.js`** - Error handling
- **`backend/src/middleware/validation.js`** - Input validation
- **`backend/src/validators/index.js`** - Joi schemas

### Utilities
- **`backend/src/utils/helpers.js`** - Helper functions
- **`backend/src/config/database.js`** - MongoDB connection

---

## 🔄 Data Flow Diagram

```
BROWSER/CLIENT
    ↓
REQUEST → Route → Middleware (Auth) → Middleware (Validate) → Controller
                                                                    ↓
                                                            Service (Logic)
                                                                    ↓
                                                          Model/Database
                                                                    ↓
RESPONSE ← Controller ← Service ← Database Results ← MongoDB
```

---

## 📁 Project File Count

| Category | Files | Examples |
|----------|-------|----------|
| Models | 2 | User, Todo |
| Controllers | 2 | UserController, TodoController |
| Services | 2 | UserService, TodoService |
| Routes | 2 | userRoutes, todoRoutes |
| Middleware | 4 | auth, errorHandler, validation, index |
| Config | 1 | database |
| Utils | 1 | helpers |
| **Source Files** | **14** | |
| Documentation | 8 | README, API_DOCUMENTATION, etc |
| Config Files | 2 | package.json, .env.example |
| **Total Files** | **24** | |

---

## ⚡ Common Commands

```bash
# Setup
cd backend && npm install && cp .env.example .env

# Development
npm run dev

# Production
npm start

# Testing
./test-api.sh

# Verification
../../verify-implementation.sh
```

---

## 🔐 Authentication Flow

```
Client Signup
    ↓
UserService.createUser()
    ↓
Hash password with bcrypt
    ↓
Save to MongoDB
    ↓
Generate JWT token
    ↓
Return token to client
    ↓
Client stores token
    ↓
For every request: Authorization: Bearer {token}
    ↓
Middleware verifies token
    ↓
Extract userId from token
    ↓
Proceed with request
```

---

## 📊 Todo Lifecycle

```
CREATE TODO
    ↓
POST /api/todos {title, priority, ...}
    ↓
Validate with Joi
    ↓
Create in MongoDB
    ↓
Return created todo
    ↓
READ TODOS
    ↓
GET /api/todos?priority=high&sortBy=dueDate
    ↓
Filter by priority, userId, archived status, etc
    ↓
Sort by creation, due date, or priority
    ↓
Paginate results
    ↓
Return todos + metadata
    ↓
UPDATE TODO
    ↓
PUT /api/todos/{id} {completed: true, ...}
    ↓
Validate input
    ↓
Update in MongoDB
    ↓
Return updated todo
    ↓
ARCHIVE TODO (Soft Delete)
    ↓
PATCH /api/todos/{id}/archive
    ↓
Set isArchived = true
    ↓
Todo hidden from active list
    ↓
Can be restored later
    ↓
RESTORE ARCHIVED TODO
    ↓
PATCH /api/todos/{id}/restore
    ↓
Set isArchived = false
    ↓
Back in active list
    ↓
PERMANENTLY DELETE
    ↓
DELETE /api/todos/{id}
    ↓
Remove completely from database
```

---

## 🧪 Testing Endpoints

### User Endpoints
```bash
# Signup
POST /api/users/signup
Body: {email, password, firstName?, lastName?}

# Login
POST /api/users/login
Body: {email, password}

# Get current user
GET /api/users/me
Header: Authorization: Bearer {token}
```

### Todo Endpoints
```bash
# Create
POST /api/todos
Header: Authorization: Bearer {token}
Body: {title, description?, priority?, dueDate?, tags?}

# Get all (with filters)
GET /api/todos?priority=high&completed=false&page=1&limit=10
Header: Authorization: Bearer {token}

# Get one
GET /api/todos/{id}
Header: Authorization: Bearer {token}

# Update
PUT /api/todos/{id}
Header: Authorization: Bearer {token}
Body: {completed?, priority?, ...}

# Archive
PATCH /api/todos/{id}/archive
Header: Authorization: Bearer {token}

# Restore
PATCH /api/todos/{id}/restore
Header: Authorization: Bearer {token}

# Delete permanently
DELETE /api/todos/{id}
Header: Authorization: Bearer {token}
```

---

## 🎯 Todo Fields Reference

```javascript
{
  _id: ObjectId,                    // MongoDB ID
  userId: ObjectId,                 // Owner (for ownership protection)
  title: String,                    // Required, 1-500 chars
  description: String,              // Optional, max 2000 chars
  completed: Boolean,               // Default: false
  priority: 'low'|'medium'|'high',  // Default: medium
  dueDate: Date,                    // Optional, ISO format
  tags: [String],                   // Optional, array of labels
  isArchived: Boolean,              // Default: false (soft delete)
  createdAt: Date,                  // Auto-generated
  updatedAt: Date                   // Auto-updated
}
```

---

## 🔍 Filter Parameters

```query
// Filtering
?priority=high                          // Filter by priority
?completed=true                         // Filter by completion
?isArchived=false                       // Filter by archived status
?tags=work,urgent                       // Filter by tags
?dueDateFrom=2024-02-01&dueDateTo=...  // Filter by date range
?search=meeting                         // Full-text search

// Sorting
?sortBy=createdAt|dueDate|priority     // Sort field
?sortOrder=asc|desc                     // Sort direction

// Pagination
?page=1                                 // Page number
?limit=10                               // Items per page (1-100)

// Combined Example
?priority=high&completed=false&sortBy=dueDate&sortOrder=asc&page=1&limit=20
```

---

## ✔️ Validation Rules

### Creating Todo
```javascript
{
  title: String,              // REQUIRED, 1-500 chars
  description: String,        // Optional, ≤2000 chars
  priority: 'low'|'medium'|'high', // Optional (default: medium)
  dueDate: ISODate,          // Optional, valid date
  tags: [String]             // Optional, array of strings
}
```

### Creating User
```javascript
{
  email: String,             // REQUIRED, valid email, unique
  password: String,          // REQUIRED, ≥6 chars, includes uppercase/number
  firstName: String,         // Optional
  lastName: String           // Optional
}
```

---

## 🛡️ Security Checklist for New Features

- [ ] Route requires `authenticate` middleware
- [ ] Query filters by `userId` (ownership protection)
- [ ] Input validated with Joi schema
- [ ] Error handling with try/catch
- [ ] No sensitive data leaked in responses
- [ ] No hard-coded secrets
- [ ] Uses environment variables

---

## 📈 Database Indexes

These are created automatically for performance:

```
✅ userId + isArchived + completed  (Fast filtering)
✅ userId + priority + dueDate      (Fast sorting)
✅ userId + tags                    (Tag filtering)
✅ title + description              (Full-text search)
```

---

## 🔗 API Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { /* actual data */ }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    {
      "field": "fieldName",
      "message": "Error message"
    }
  ]
}
```

---

## 📚 Documentation Priority

1. **First Read:** `QUICK_START.md` (5 min setup)
2. **Then Read:** `API_DOCUMENTATION.md` (endpoints)
3. **Deep Dive:** `ARCHITECTURE.md` (design patterns)
4. **Deploy:** `DEPLOYMENT.md` (production)
5. **Extend:** `CONTRIBUTING.md` (add features)

---

## ⚙️ Environment Variables

```env
NODE_ENV=development           # development | production
PORT=5000                      # Server port
MONGODB_URI=mongodb://...      # Database connection
JWT_SECRET=your_secret_key     # Change in production!
JWT_EXPIRY=7d                  # Token expiration
CORS_ORIGIN=http://localhost:3000  # Frontend URL
```

---

## 🚨 Common Errors & Solutions

| Error | Cause | Solution |
|-------|-------|----------|
| Port already in use | Port 5000 taken | Change PORT in .env |
| MongoDB connection failed | No MongoDB running | Start MongoDB or check URI |
| Invalid token | Expired or wrong token | Login again to get new token |
| 401 Unauthorized | No auth header | Add `Authorization: Bearer {token}` |
| 400 Validation error | Invalid input | Check request body format |
| 404 Not found | Todo/user doesn't exist | Verify ID is correct |

---

## 🎓 Learning Paths

### For Frontend Developers
- Start with: `API_DOCUMENTATION.md`
- Example requests section
- EXAMPLES.json file
- test-api.sh script

### For Backend Developers
- Start with: `ARCHITECTURE.md`
- Then: Read source files in order
- Then: `CONTRIBUTING.md` for extending

### For DevOps/Deployment
- Start with: `DEPLOYMENT.md`
- Environment setup
- Database configuration
- Monitoring setup

---

## ✍️ Code Editor Tips

### VS Code Extensions
- REST Client (for API testing)
- Prettier (code formatting)
- ESLint (linting)
- Postman (API client)

### Quick Test in Terminal
```bash
# Set TOKEN variable
export TOKEN="your_jwt_token"

# Use in curl
curl http://localhost:5000/api/todos \
  -H "Authorization: Bearer $TOKEN"
```

---

## 🚀 Deployment Checklist

- [ ] Test locally with `npm run dev`
- [ ] Run `test-api.sh` for endpoint verification
- [ ] Copy `.env.example` to `.env`
- [ ] Change JWT_SECRET to random value
- [ ] Use production MongoDB
- [ ] Set NODE_ENV=production
- [ ] Configure CORS for your domain
- [ ] Setup error monitoring
- [ ] Enable database backups
- [ ] Deploy to chosen platform

---

## 📞 Quick Help Commands

```bash
# View all routes
grep -r "router\." src/routes/

# Search for a function
grep -r "getTodos" src/

# Find all error handlers
grep -r "errorHandler\|next(error)" src/

# Count lines of code
find src -name "*.js" | xargs wc -l | tail -1

# Format code
npx prettier --write src/
```

---

**👉 Start Here:** Open `QUICK_START.md` and follow the 5-minute setup! 🚀
