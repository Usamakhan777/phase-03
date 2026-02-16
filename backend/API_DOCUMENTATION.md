# Phase 3 - Advanced Todo Backend API

Complete PHASE 3 implementation with advanced features, filtering, sorting, and pagination.

## 🚀 Features

### 1. **Advanced Todo Model**
- ✅ Priority levels (low, medium, high)
- ✅ Due dates
- ✅ Tags (array of strings)
- ✅ Archive functionality (soft delete)

### 2. **Filtering & Searching**
- Filter by priority
- Filter by completion status
- Filter by archived status
- Filter by tags
- Filter by due date range
- Full-text search on title and description

### 3. **Sorting**
- Sort by created date
- Sort by due date
- Sort by priority
- Ascending and descending order

### 4. **Pagination**
- Page-based pagination
- Configurable limit (1-100)
- Returns total todos, current page, and total pages

### 5. **Security**
- JWT authentication
- User ownership protection
- Password hashing with bcrypt

### 6. **Error Handling**
- Global error handler middleware
- Proper HTTP status codes
- Consistent JSON error responses

### 7. **Validation**
- Request body validation with Joi
- Query parameter validation
- Custom error messages

### 8. **Soft Delete**
- Archive todos instead of permanent deletion
- Restore archived todos
- Permanently delete archived todos

## 📁 Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── UserController.js
│   │   └── TodoController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   ├── errorHandler.js
│   │   └── validation.js
│   ├── models/
│   │   ├── User.js
│   │   └── Todo.js
│   ├── routes/
│   │   ├── userRoutes.js
│   │   └── todoRoutes.js
│   ├── services/
│   │   ├── UserService.js
│   │   └── TodoService.js
│   ├── validators/
│   │   └── index.js
│   └── index.js
├── .env.example
└── package.json
```

## 🔧 Setup Instructions

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Environment Configuration
```bash
cp .env.example .env
```

Edit `.env` with your configuration:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/phase3-todo
JWT_SECRET=your_super_secret_jwt_key
```

### 3. Start MongoDB
```bash
# Using local MongoDB
mongod

# OR using Docker
docker run -d -p 27017:27017 --name mongo mongo:latest
```

### 4. Run the Server
```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

Server will run at `http://localhost:5000`

## 📚 API Endpoints

### User Routes

#### 1. **Signup**
```http
POST /api/users/signup
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "Password123",
  "firstName": "John",
  "lastName": "Doe"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "_id": "65abc123...",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "isActive": true,
      "createdAt": "2024-02-16T10:00:00Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

#### 2. **Login**
```http
POST /api/users/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "Password123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "_id": "65abc123...",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe"
    },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

#### 3. **Get Current User**
```http
GET /api/users/me
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```

**Response (200):**
```json
{
  "success": true,
  "message": "User fetched successfully",
  "data": {
    "user": {
      "_id": "65abc123...",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe"
    }
  }
}
```

---

### Todo Routes

All todo routes require authentication. Include the JWT token in the Authorization header:
```
Authorization: Bearer {token}
```

#### 1. **Create Todo**
```http
POST /api/todos
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Complete project",
  "description": "Finish Phase 3 implementation",
  "priority": "high",
  "dueDate": "2024-02-28T23:59:59Z",
  "tags": ["work", "important"]
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Todo created successfully",
  "data": {
    "todo": {
      "_id": "65abc456...",
      "userId": "65abc123...",
      "title": "Complete project",
      "description": "Finish Phase 3 implementation",
      "completed": false,
      "priority": "high",
      "dueDate": "2024-02-28T23:59:59Z",
      "tags": ["work", "important"],
      "isArchived": false,
      "createdAt": "2024-02-16T10:00:00Z",
      "updatedAt": "2024-02-16T10:00:00Z"
    }
  }
}
```

#### 2. **Get All Todos (with Filtering, Sorting, Pagination)**
```http
GET /api/todos?page=1&limit=10&priority=high&completed=false&sortBy=dueDate&sortOrder=asc&search=project
Authorization: Bearer {token}
```

**Query Parameters:**
- `page` (default: 1) - Page number
- `limit` (default: 10, max: 100) - Items per page
- `priority` - Filter by priority: `low`, `medium`, `high`
- `completed` - Filter by status: `true` or `false`
- `status` - Alternative filter: `completed` or `pending`
- `isArchived` - Filter archived: `true` or `false`
- `tags` - Comma-separated tags: `work,important`
- `dueDateFrom` - Start date for range
- `dueDateTo` - End date for range
- `sortBy` - Sort field: `createdAt`, `dueDate`, `priority`
- `sortOrder` - Order: `asc` or `desc`
- `search` - Text search in title and description

**Examples:**
```http
# Get high priority pending todos
GET /api/todos?priority=high&completed=false

# Get todos due in February 2024
GET /api/todos?dueDateFrom=2024-02-01&dueDateTo=2024-02-29

# Search and sort by due date
GET /api/todos?search=project&sortBy=dueDate&sortOrder=asc

# Get todos with specific tags
GET /api/todos?tags=work,important

# Paginate results
GET /api/todos?page=2&limit=20
```

**Response (200):**
```json
{
  "success": true,
  "message": "Todos fetched successfully",
  "data": {
    "todos": [
      {
        "_id": "65abc456...",
        "title": "Complete project",
        "description": "Finish Phase 3 implementation",
        "completed": false,
        "priority": "high",
        "dueDate": "2024-02-28T23:59:59Z",
        "tags": ["work", "important"],
        "isArchived": false,
        "createdAt": "2024-02-16T10:00:00Z"
      }
    ],
    "pagination": {
      "totalTodos": 15,
      "currentPage": 1,
      "totalPages": 2,
      "limit": 10
    }
  }
}
```

#### 3. **Get Single Todo**
```http
GET /api/todos/{id}
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Todo fetched successfully",
  "data": {
    "todo": {
      "_id": "65abc456...",
      "title": "Complete project",
      "priority": "high",
      ...
    }
  }
}
```

#### 4. **Update Todo**
```http
PUT /api/todos/{id}
Authorization: Bearer {token}
Content-Type: application/json

{
  "completed": true,
  "priority": "medium",
  "tags": ["work", "done"]
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Todo updated successfully",
  "data": {
    "todo": { ... }
  }
}
```

#### 5. **Archive Todo (Soft Delete)**
```http
PATCH /api/todos/{id}/archive
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Todo archived successfully",
  "data": {
    "todo": {
      "isArchived": true,
      ...
    }
  }
}
```

#### 6. **Restore Archived Todo**
```http
PATCH /api/todos/{id}/restore
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Todo restored successfully",
  "data": {
    "todo": {
      "isArchived": false,
      ...
    }
  }
}
```

#### 7. **Get Archived Todos**
```http
GET /api/todos/archived?page=1&limit=10
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Archived todos fetched successfully",
  "data": {
    "todos": [...],
    "pagination": { ... }
  }
}
```

#### 8. **Permanently Delete Todo**
```http
DELETE /api/todos/{id}
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Todo deleted permanently"
}
```

#### 9. **Delete All Archived Todos**
```http
DELETE /api/todos/archived/all
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "success": true,
  "message": "5 archived todo(s) deleted permanently",
  "data": {
    "deletedCount": 5
  }
}
```

---

## 🧪 Testing with cURL

### 1. Signup
```bash
curl -X POST http://localhost:5000/api/users/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "Password123",
    "firstName": "John",
    "lastName": "Doe"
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

### 3. Create Todo
```bash
TOKEN="your_jwt_token_here"

curl -X POST http://localhost:5000/api/todos \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Buy groceries",
    "description": "Milk, eggs, bread",
    "priority": "high",
    "dueDate": "2024-02-20T23:59:59Z",
    "tags": ["shopping", "urgent"]
  }'
```

### 4. Get Todos with Filters
```bash
TOKEN="your_jwt_token_here"

# Get high priority pending todos
curl "http://localhost:5000/api/todos?priority=high&completed=false" \
  -H "Authorization: Bearer $TOKEN"

# Get todos due in February
curl "http://localhost:5000/api/todos?dueDateFrom=2024-02-01&dueDateTo=2024-02-29" \
  -H "Authorization: Bearer $TOKEN"

# Search todos
curl "http://localhost:5000/api/todos?search=groceries" \
  -H "Authorization: Bearer $TOKEN"

# Sort by due date ascending
curl "http://localhost:5000/api/todos?sortBy=dueDate&sortOrder=asc" \
  -H "Authorization: Bearer $TOKEN"
```

### 5. Update Todo
```bash
TOKEN="your_jwt_token_here"
TODO_ID="65abc456..."

curl -X PUT http://localhost:5000/api/todos/$TODO_ID \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "completed": true,
    "priority": "low"
  }'
```

### 6. Archive Todo
```bash
TOKEN="your_jwt_token_here"
TODO_ID="65abc456..."

curl -X PATCH http://localhost:5000/api/todos/$TODO_ID/archive \
  -H "Authorization: Bearer $TOKEN"
```

---

## 🔐 Authentication

All protected endpoints require a valid JWT token in the Authorization header:

```http
Authorization: Bearer {token}
```

The token is obtained from signup or login endpoints and includes the user ID and expiration time.

---

## 📋 Validation Rules

### Creating a Todo
- **title**: Required, string, 1-500 characters
- **description**: Optional, string, max 2000 characters
- **priority**: Optional, enum: low, medium, high (default: medium)
- **dueDate**: Optional, valid date
- **tags**: Optional, array of strings

### Updating a Todo
- All fields are optional (but at least one must be provided)
- **completed**: Boolean
- **priority**: enum: low, medium, high
- **dueDate**: Valid date (can be null)
- Other fields follow creation rules

### Signup
- **email**: Required, valid email, must be unique
- **password**: Required, min 6 chars, must include uppercase, lowercase, and number
- **firstName**: Optional, string
- **lastName**: Optional, string

### Login
- **email**: Required, valid email
- **password**: Required, string

---

## 🚨 Error Responses

### 400 Bad Request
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

### 401 Unauthorized
```json
{
  "success": false,
  "message": "No authorization token provided"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Todo not found"
}
```

### 409 Conflict
```json
{
  "success": false,
  "message": "Email already registered"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Internal server error"
}
```

---

## 📊 Database Indexes

The Todo model uses the following indexes for optimal performance:
- `userId + isArchived + completed` - For quick filtering
- `userId + priority + dueDate` - For sorting operations
- `userId + tags` - For tag filtering
- `title + description` (text index) - For full-text search

---

## 🛡️ Security Features

1. **JWT Authentication** - Tokens expire after 7 days
2. **Password Hashing** - Using bcrypt with salt rounds of 10
3. **User Ownership** - All queries filtered by userId
4. **CORS** - Configurable cross-origin requests
5. **Helmet** - HTTP headers security
6. **Input Validation** - Joi schema validation
7. **Rate Limiting** - Ready for implementation

---

## 📝 Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| NODE_ENV | development | Environment mode |
| PORT | 5000 | Server port |
| MONGODB_URI | mongodb://localhost:27017/phase3-todo | MongoDB connection string |
| JWT_SECRET | - | JWT signing secret (MUST change in production) |
| JWT_EXPIRY | 7d | Token expiration time |
| CORS_ORIGIN | http://localhost:3000 | Allowed CORS origin |

---

## 🚀 Deployment Notes

For production deployment:
1. Change `JWT_SECRET` to a strong random string
2. Set `NODE_ENV=production`
3. Use a managed MongoDB service (MongoDB Atlas, AWS, etc.)
4. Enable CORS for your frontend domain
5. Use environment variables from secure vaults
6. Set up SSL/TLS certificates
7. Configure rate limiting
8. Monitor error logs and performance

---

## 📦 Dependencies

- **express**: Web framework
- **mongoose**: MongoDB ODM
- **jsonwebtoken**: JWT authentication
- **bcryptjs**: Password hashing
- **joi**: Schema validation
- **cors**: Cross-origin support
- **helmet**: HTTP headers security
- **morgan**: HTTP request logger

---

## ✅ PHASE 3 Implementation Checklist

- ✅ Advanced Todo model with priority, dueDate, tags, isArchived
- ✅ Filtering by priority, completion, archived status, tags, date range
- ✅ Text search in title and description
- ✅ Sorting by createdAt, dueDate, priority (asc/desc)
- ✅ Pagination with page, limit, and metadata
- ✅ Validation with Joi
- ✅ Soft delete with archive/restore
- ✅ Permanent delete for archived todos
- ✅ Global error handling middleware
- ✅ Clean architecture with MVC pattern
- ✅ Service layer for business logic
- ✅ JWT authentication and ownership protection
- ✅ Comprehensive API documentation
- ✅ Production-ready code

---

## 📞 Support

For issues or questions, refer to the API documentation or contact the development team.
