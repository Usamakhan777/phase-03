# Phase 3 Advanced Todo Backend

A production-ready Todo API backend built with Node.js, Express, and MongoDB. PHASE 3 includes advanced features like filtering, sorting, pagination, and soft delete functionality.

## 🎯 Features

### ✨ Core Features
- **User Management**: Signup, Login, Profile authentication
- **JWT Authentication**: Secure token-based auth with 7-day expiry
- **User Ownership**: All todos are protected by user ID
- **Password Security**: BCrypt hashing with salt rounds

### 📊 Advanced Todo Features
- **Priority Levels**: low, medium, high
- **Due Dates**: ISO 8601 date support
- **Tags**: Multiple tags per todo
- **Soft Delete**: Archive todos instead of permanent deletion

### 🔍 Filtering & Search
- Filter by priority level
- Filter by completion status
- Filter by archived status
- Filter by tags (single or multiple)
- Filter by date range
- Full-text search in title and description

### 📈 Sorting & Pagination
- Sort by created date
- Sort by due date
- Sort by priority
- Ascending/descending order
- Page-based pagination with configurable limits
- Metadata: total count, current page, total pages

### 🛡️ Error Handling & Validation
- Global error handler middleware
- Joi schema validation
- Proper HTTP status codes
- Consistent JSON error responses

## 📋 Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.js              # MongoDB connection
│   ├── controllers/
│   │   ├── UserController.js        # Authentication logic
│   │   └── TodoController.js        # Todo CRUD operations
│   ├── middleware/
│   │   ├── auth.js                  # JWT verification
│   │   ├── errorHandler.js          # Error handling
│   │   └── validation.js            # Request validation
│   ├── models/
│   │   ├── User.js                  # User schema
│   │   └── Todo.js                  # Todo schema
│   ├── routes/
│   │   ├── userRoutes.js            # User endpoints
│   │   └── todoRoutes.js            # Todo endpoints
│   ├── services/
│   │   ├── UserService.js           # User business logic
│   │   └── TodoService.js           # Todo business logic
│   ├── validators/
│   │   └── index.js                 # Joi validation schemas
│   └── index.js                     # Entry point
├── .env.example                     # Environment variables template
├── package.json                     # Dependencies
├── API_DOCUMENTATION.md             # Complete API reference
├── QUICK_START.md                   # Quick setup guide
├── EXAMPLES.json                    # API examples in JSON
├── test-api.sh                      # Bash script for testing
└── README.md                        # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js >= 16
- MongoDB (local or cloud)
- npm or yarn

### Installation

1. **Clone and navigate to backend**
```bash
cd backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup environment variables**
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. **Start MongoDB** (if using local)
```bash
mongod
```

5. **Run the server**
```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

The API will be available at `http://localhost:5000`

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the backend directory:

```env
# Server
NODE_ENV=development
PORT=5000
API_URL=http://localhost:5000

# Database
MONGODB_URI=mongodb://localhost:27017/phase3-todo
MONGODB_TEST_URI=mongodb://localhost:27017/phase3-todo-test

# JWT
JWT_SECRET=your_super_secret_key_change_in_production
JWT_EXPIRY=7d
REFRESH_TOKEN_SECRET=your_refresh_secret
REFRESH_TOKEN_EXPIRY=30d

# CORS
CORS_ORIGIN=http://localhost:3000

# Logging
LOG_LEVEL=debug
```

## 📚 API Endpoints

### User Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/users/signup` | Register new user |
| POST | `/api/users/login` | Login user |
| GET | `/api/users/me` | Get current user (requires auth) |

### Todo Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/todos` | Get todos (with filters/sort/pagination) |
| POST | `/api/todos` | Create todo |
| GET | `/api/todos/:id` | Get single todo |
| PUT | `/api/todos/:id` | Update todo |
| PATCH | `/api/todos/:id/archive` | Archive todo |
| PATCH | `/api/todos/:id/restore` | Restore archived todo |
| DELETE | `/api/todos/:id` | Delete permanently |
| GET | `/api/todos/archived` | Get archived todos |
| DELETE | `/api/todos/archived/all` | Delete all archived |

## 🔐 Authentication

Include JWT token in Authorization header:
```
Authorization: Bearer {token}
```

## 📖 Usage Examples

### 1. Create an Account
```bash
curl -X POST http://localhost:5000/api/users/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "Password123",
    "firstName": "John"
  }'
```

### 2. Login
```bash
curl -X POST http://localhost:5000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "Password123"
  }'
```

### 3. Create a Todo
```bash
curl -X POST http://localhost:5000/api/todos \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Complete project",
    "description": "Finish Phase 3",
    "priority": "high",
    "dueDate": "2024-02-28T23:59:59Z",
    "tags": ["work", "urgent"]
  }'
```

### 4. Get Todos with Filters
```bash
# Get high priority pending todos
curl "http://localhost:5000/api/todos?priority=high&completed=false" \
  -H "Authorization: Bearer {token}"

# Get todos due in February
curl "http://localhost:5000/api/todos?dueDateFrom=2024-02-01&dueDateTo=2024-02-29" \
  -H "Authorization: Bearer {token}"

# Search and sort
curl "http://localhost:5000/api/todos?search=project&sortBy=dueDate&sortOrder=asc" \
  -H "Authorization: Bearer {token}"

# Pagination
curl "http://localhost:5000/api/todos?page=2&limit=20" \
  -H "Authorization: Bearer {token}"
```

### 5. Update Todo
```bash
curl -X PUT http://localhost:5000/api/todos/{id} \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "completed": true,
    "priority": "low"
  }'
```

### 6. Archive Todo
```bash
curl -X PATCH http://localhost:5000/api/todos/{id}/archive \
  -H "Authorization: Bearer {token}"
```

## 📖 Complete Documentation

For detailed API documentation, see [API_DOCUMENTATION.md](API_DOCUMENTATION.md)

For quick start and troubleshooting, see [QUICK_START.md](QUICK_START.md)

For API examples in JSON, see [EXAMPLES.json](EXAMPLES.json)

## 🧪 Testing

### Run Testing Script
```bash
chmod +x test-api.sh
./test-api.sh
```

### Test with Postman
1. Import [EXAMPLES.json](EXAMPLES.json) into Postman
2. Set up environment variables with your token
3. Run requests

### Manual Testing
Use `curl` commands provided in documentation

## 🗄️ Database Schema

### User Model
```javascript
{
  email: String (unique, required),
  password: String (hashed),
  firstName: String,
  lastName: String,
  isActive: Boolean (default: true),
  createdAt: Date,
  updatedAt: Date
}
```

### Todo Model
```javascript
{
  userId: ObjectId (required, indexed),
  title: String (required),
  description: String,
  completed: Boolean (default: false),
  priority: String (enum: low, medium, high),
  dueDate: Date,
  tags: [String],
  isArchived: Boolean (default: false),
  createdAt: Date,
  updatedAt: Date
}
```

## 🔑 Key Features Explained

### Filtering
```
GET /api/todos?priority=high&completed=false&isArchived=false
```

### Searching
```
GET /api/todos?search=meeting
```

### Sorting
```
GET /api/todos?sortBy=dueDate&sortOrder=asc
```

### Pagination
```
GET /api/todos?page=2&limit=20
```

### Soft Delete
```
PATCH /api/todos/{id}/archive    # Hide from active list
PATCH /api/todos/{id}/restore    # Restore from archive
DELETE /api/todos/{id}           # Permanently delete
```

## 🛠️ Technologies Used

- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **Bcryptjs** - Password hashing
- **Joi** - Schema validation
- **Helmet** - Security headers
- **CORS** - Cross-origin support
- **Morgan** - HTTP logging

## 📊 Query Parameter Options

### Pagination
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10, max: 100)

### Filtering
- `priority` - low, medium, high
- `completed` - true/false
- `isArchived` - true/false
- `tags` - Comma-separated tags
- `dueDateFrom` - Start date
- `dueDateTo` - End date
- `search` - Text search

### Sorting
- `sortBy` - createdAt, dueDate, priority
- `sortOrder` - asc, desc

## 🔐 Security Features

✅ JWT authentication with expiry
✅ Password hashing with bcrypt
✅ User ownership protection
✅ Input validation with Joi
✅ CORS configuration
✅ Helmet security headers
✅ MongoDB injection prevention
✅ XSS protection

## 📝 Error Handling

The API returns consistent error responses:

```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    {
      "field": "fieldName",
      "message": "Validation error message"
    }
  ]
}
```

## 🚀 Production Deployment

Before deploying to production:

1. **Change JWT_SECRET** to a strong random value
2. **Use managed MongoDB** (MongoDB Atlas, AWS, Azure)
3. **Enable HTTPS/TLS**
4. **Configure CORS** for your domain
5. **Set NODE_ENV=production**
6. **Add rate limiting**
7. **Setup monitoring and logging**
8. **Configure backups**
9. **Use environment secrets** (not hardcoded)

## 📞 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
- Ensure MongoDB is running: `mongod`
- Check MONGODB_URI in .env

### Port Already in Use
```
Error: listen EADDRINUSE :::5000
```
- Change PORT in .env OR
- Kill process: `lsof -ti:5000 | xargs kill -9`

### Token Expired
- Request new token from login endpoint
- Default expiry is 7 days (configurable in .env)

### Validation Errors
- Check request body matches schema
- Review error messages for required/invalid fields

## 📃 API Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message",
  "errors": [ ... ]
}
```

## 🗂️ File Descriptions

| File | Purpose |
|------|---------|
| `src/index.js` | Express server setup and initialization |
| `src/config/database.js` | MongoDB connection management |
| `src/models/User.js` | User schema and authentication methods |
| `src/models/Todo.js` | Todo schema with advanced fields |
| `src/controllers/UserController.js` | User endpoint logic |
| `src/controllers/TodoController.js` | Todo endpoint logic |
| `src/services/UserService.js` | User business logic |
| `src/services/TodoService.js` | Todo business logic with filtering |
| `src/middleware/auth.js` | JWT authentication |
| `src/middleware/errorHandler.js` | Error handling |
| `src/middleware/validation.js` | Request validation |
| `src/validators/index.js` | Joi validation schemas |
| `src/routes/userRoutes.js` | User routes |
| `src/routes/todoRoutes.js` | Todo routes |

## 📜 License

MIT

## 👨‍💻 Contributing

Contributions are welcome! Please follow the established code style and patterns.

## 📞 Support

For issues, questions, or suggestions, refer to the documentation files or contact the development team.

---

**Ready to use!** Follow the [QUICK_START.md](QUICK_START.md) for immediate setup.
