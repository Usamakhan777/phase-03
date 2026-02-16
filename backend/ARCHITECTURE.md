# PHASE 3 Backend - Architecture & Design

## 🏗️ Architecture Overview

This backend follows a **layered architecture** pattern with clear separation of concerns:

```
┌─────────────────────────────────────┐
│     Routes & Validation             │
│  (Express Router + Joi Schemas)     │
└─────────────────┬───────────────────┘
                  ↓
┌─────────────────────────────────────┐
│     Controllers                     │
│  (Request/Response Handling)        │
└─────────────────┬───────────────────┘
                  ↓
┌─────────────────────────────────────┐
│     Services                        │
│  (Business Logic)                   │
└─────────────────┬───────────────────┘
                  ↓
┌─────────────────────────────────────┐
│     Models                          │
│  (MongoDB Schemas)                  │
└─────────────────┬───────────────────┘
                  ↓
┌─────────────────────────────────────┐
│     Database                        │
│  (MongoDB)                          │
└─────────────────────────────────────┘
```

## 📋 Layer Details

### 1. Routes Layer (`src/routes/`)
- **Purpose**: Define API endpoints and attach validation middleware
- **Responsibility**: Map HTTP methods to controllers
- **Pattern**: Express Router with middleware chain

**Example Flow:**
```javascript
router.get(
  '/',
  authenticate,           // Middleware 1: Auth
  validateQuery(...),     // Middleware 2: Validation
  TodoController.getTodos // Middleware 3: Handler
);
```

### 2. Controller Layer (`src/controllers/`)
- **Purpose**: Handle HTTP request/response
- **Responsibility**: Extract request data, call services, format responses
- **Pattern**: Static methods with req/res/next parameters

**Example:**
```javascript
static async getTodos(req, res, next) {
  try {
    const result = await TodoService.getTodos(req.userId, req.query);
    res.status(200).json({
      success: true,
      data: result
    });
  } catch (error) {
    next(error);  // Pass to error handler
  }
}
```

### 3. Service Layer (`src/services/`)
- **Purpose**: Implement business logic
- **Responsibility**: Database operations, filtering, sorting, validation
- **Pattern**: Static class methods

**Example:**
```javascript
static async getTodos(userId, queryParams) {
  // Build filter query
  const filter = { userId, ...buildFilters(queryParams) };
  
  // Execute database query
  const [todos, count] = await Promise.all([
    Todo.find(filter).sort(...).skip(...).limit(...),
    Todo.countDocuments(filter)
  ]);
  
  // Return formatted result
  return { todos, pagination: {...} };
}
```

### 4. Model Layer (`src/models/`)
- **Purpose**: Define database schema and indexes
- **Responsibility**: Schema validation, pre/post hooks, methods
- **Pattern**: Mongoose schemas with indexes

**Example:**
```javascript
userSchema.pre('save', async (next) => {
  // Hash password before saving
});

userSchema.index({ userId: 1, isArchived: 1 });  // Optimize queries
```

### 5. Middleware Layer (`src/middleware/`)
- **Purpose**: Cross-cutting concerns
- **Responsibility**: Authentication, validation, error handling
- **Pattern**: Express middleware functions

**Types:**
- **Auth**: Verify JWT tokens
- **Validation**: Validate requests against schemas
- **Error Handler**: Centralized error handling

## 🔄 Request Flow Example

```
1. Client Request
   ↓
2. Route matching & Auth Middleware
   → Verifies JWT token
   → Adds userId to request
   ↓
3. Validation Middleware
   → Checks query/body against Joi schema
   → Returns 400 if invalid
   ↓
4. Controller Method
   → Extracts parameters
   → Calls service method
   ↓
5. Service Method
   → Builds MongoDB filter
   → Executes query
   → Formats response
   → Returns to controller
   ↓
6. Controller Response
   → Formats success response
   → Sends 200 JSON
   ↓
7. Client Response (or Error Handler if exception)
```

## 🛡️ Error Handling Flow

```
Any Layer throws Error
   ↓
Controller catches with try/catch
   ↓
Calls next(error)
   ↓
Error Handler Middleware
   → Checks error type (Mongoose, Joi, Custom, etc.)
   → Returns appropriate status code
   → Sends formatted error response
   ↓
Client receives error JSON
```

## 📊 Data Flow for Todo Filtering

```
GET /api/todos?priority=high&sortBy=dueDate&page=1&limit=10
   ↓
Route: validateQuery(getTodoQueryValidation)
   → Validate query parameters
   ↓
Controller: TodoController.getTodos(req, res, next)
   → Extract req.userId from JWT token
   → Pass to service: TodoService.getTodos(userId, req.query)
   ↓
Service: TodoService.getTodos(userId, queryParams)
   → Build filter: { userId, priority: 'high', isArchived: false }
   → Build sort: { dueDate: 1 }
   → Calculate pagination: skip=0, limit=10
   → Execute: Todo.find(filter).sort(sort).skip(skip).limit(limit)
   → Count: Todo.countDocuments(filter)
   ↓
Database: MongoDB Query
   → Uses indexes for fast retrieval
   → Returns matching documents
   ↓
Service returns:
   {
     todos: [...],
     pagination: {
       totalTodos: 25,
       currentPage: 1,
       totalPages: 3,
       limit: 10
     }
   }
   ↓
Controller formats response
   ↓
Client receives JSON with todos and metadata
```

## 🔍 Key Design Patterns

### 1. Service Pattern
**Purpose**: Isolate business logic from HTTP layer

**Benefit**: 
- Reusable logic (can be called from different endpoints)
- Easy to test
- Easy to modify business rules

```javascript
// Can be called from API or scheduled job
const todos = await TodoService.getTodos(userId, filters);
```

### 2. Validation Pattern
**Purpose**: Ensure data integrity before processing

**Two-Level Validation:**
```
Schema Level (Joi)      → Request validation
Model Level (Mongoose)  → Database schema validation
```

### 3. Middleware Chain Pattern
**Purpose**: Process request through multiple handlers

```javascript
router.route('/').post(
  validateBody(schema),        // Level 1
  authenticate,                // Level 2
  TodoController.createTodo    // Level 3
);
```

### 4. Error Wrapper Pattern
**Purpose**: Consistent error handling

```javascript
// All errors are caught and passed through error handler
try {
  await operation();
} catch (error) {
  next(error);  // Unified error handling
}
```

## 🗂️ File Organization

### Models
```
src/models/
├── User.js          # User schema, auth methods
└── Todo.js          # Todo schema, indexes
```

### Controllers
```
src/controllers/
├── UserController.js   # signup, login, getMe
└── TodoController.js   # CRUD + archive/restore
```

### Services
```
src/services/
├── UserService.js      # Auth logic, token generation
└── TodoService.js      # Todo CRUD, filtering, sorting
```

### Middleware
```
src/middleware/
├── auth.js             # JWT verification
├── errorHandler.js     # Error handling
├── validation.js       # Joi validation
└── index.js            # Export all
```

### Routes
```
src/routes/
├── userRoutes.js       # /api/users endpoints
└── todoRoutes.js       # /api/todos endpoints
```

### Validators
```
src/validators/
└── index.js            # Joi schemas
```

### Utils
```
src/utils/
└── helpers.js          # Utility functions
```

### Config
```
src/config/
└── database.js         # MongoDB connection
```

## 🚀 Async/Await Pattern

All async operations use async/await:

```javascript
// ✅ Good - Readable and maintainable
async static getTodos(userId, queryParams) {
  const todos = await Todo.find(...);
  const count = await Todo.countDocuments(...);
  return { todos, pagination: {...} };
}

// ❌ Avoid - Callback hell
static getTodos(userId, queryParams, callback) {
  Todo.find(..., (err, todos) => {
    Todo.countDocuments(..., (err, count) => {
      // nested callbacks...
    });
  });
}
```

## 🔐 Security Layers

### 1. Authentication Layer (Middleware)
```javascript
// Every protected route has: authenticate middleware
router.get('/', authenticate, handler);
```

### 2. Ownership Protection (Service)
```javascript
// Every query includes userId filter
Todo.find({ userId, ... })
```

### 3. Input Validation (Middleware + Model)
```javascript
// Joi schema validates request
// Mongoose schema validates data
```

### 4. Error Handling (Middleware)
```javascript
// Errors don't leak sensitive info
// Consistent error format
```

## 📈 Scalability Considerations

### Database Indexes
```javascript
// Fast lookups by userId
todoSchema.index({ userId: 1, isArchived: 1, completed: 1 });

// Fast sorting
todoSchema.index({ userId: 1, dueDate: 1 });

// Fast tag filtering
todoSchema.index({ userId: 1, tags: 1 });

// Full-text search
todoSchema.index({ title: 'text', description: 'text' });
```

### Query Optimization
```javascript
// Parallel queries instead of sequential
const [todos, count] = await Promise.all([
  Todo.find(...),
  Todo.countDocuments(...)
]);

// Pagination reduces data transfer
limit: Math.min(query.limit, 100)
```

### Caching Opportunities
```javascript
// User data could be cached
// Todo counts could be cached
// Can be added without changing architecture
```

## 🧪 Testing Strategy

### Unit Tests
- Service methods
- Utility functions
- Validation schemas

### Integration Tests
- Full request/response cycle
- Database interactions
- Error handling

### Example Structure:
```javascript
describe('TodoService.getTodos', () => {
  it('should filter todos by priority', async () => {
    const result = await TodoService.getTodos(userId, { priority: 'high' });
    expect(result.todos.every(t => t.priority === 'high')).toBe(true);
  });
});
```

## 📋 Code Quality

### Best Practices
1. **DRY (Don't Repeat Yourself)**: Reuse service methods
2. **SOLID Principles**: Single responsibility per layer
3. **Error Handling**: Try/catch in controllers, error middleware
4. **Async/Await**: Modern JavaScript patterns
5. **Input Validation**: Both client and server side
6. **Consistent Response Format**: All responses follow same structure

### Naming Conventions
- **Controllers**: `{Entity}Controller` (e.g., `TodoController`)
- **Services**: `{Entity}Service` (e.g., `TodoService`)
- **Routes**: `{entity}Routes` (e.g., `todoRoutes`)
- **Methods**: `camelCase` (e.g., `createTodo`, `getTodos`)
- **Files**: `PascalCase` for classes, `camelCase` for utilities

## 🔄 Extending the Architecture

### Adding a New Feature

1. **Create Model**
   ```javascript
   // src/models/NewModel.js
   const schema = new mongoose.Schema({...});
   module.exports = mongoose.model('New', schema);
   ```

2. **Create Service**
   ```javascript
   // src/services/NewService.js
   class NewService {
     static async create(...) {...}
     static async getAll(...) {...}
   }
   module.exports = NewService;
   ```

3. **Create Controller**
   ```javascript
   // src/controllers/NewController.js
   class NewController {
     static async create(req, res, next) {...}
   }
   module.exports = NewController;
   ```

4. **Create Routes**
   ```javascript
   // src/routes/newRoutes.js
   router.post('/', validateBody(...), NewController.create);
   ```

5. **Register Routes**
   ```javascript
   // src/index.js
   app.use('/api/new', newRoutes);
   ```

## 📚 Dependencies & Their Roles

| Package | Role | Why |
|---------|------|-----|
| express | Web framework | HTTP server |
| mongoose | ODM | MongoDB abstraction |
| jsonwebtoken | Authentication | Secure token generation |
| bcryptjs | Password hashing | Security |
| joi | Validation | Schema validation |
| cors | CORS | Cross-origin requests |
| helmet | Security | HTTP headers |
| morgan | Logging | HTTP logging |

## 🎯 Summary

This architecture provides:
- ✅ Clear separation of concerns
- ✅ Reusable business logic
- ✅ Consistent error handling
- ✅ Easy to test
- ✅ Easy to scale
- ✅ Easy to maintain
- ✅ Professional code structure
- ✅ Security by design
