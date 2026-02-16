# Contributing Guide

## 🤝 Contributing to Phase 3 Todo Backend

Thank you for your interest in contributing! This document provides guidelines for developers working on this project.

## 📋 Code Style & Standards

### Naming Conventions

**Files:**
- Model files: `PascalCase` (e.g., `User.js`, `Todo.js`)
- Service files: `PascalCase` (e.g., `UserService.js`)
- Controller files: `PascalCase` (e.g., `UserController.js`)
- Route files: `camelCase` (e.g., `userRoutes.js`)
- Utility files: `camelCase` (e.g., `helpers.js`)

**Variables & Functions:**
- Use `camelCase` (e.g., `getUserById`, `createTodo`)
- Use descriptive names (e.g., `calculatePagination` not `calcPage`)
- Constants in `UPPER_SNAKE_CASE` (e.g., `MAX_LIMIT = 100`)

**Classes:**
- Use `PascalCase` (e.g., `class UserService`)
- Static methods for utilities (e.g., `UserService.generateToken()`)

### Code Formatting

```javascript
// ✅ Good - Clear and readable
async createTodo(userId, todoData) {
  const todo = new Todo({
    userId,
    ...todoData,
  });

  await todo.save();
  return todo;
}

// ❌ Avoid - Hard to read
async createTodo(a,b){const c=new Todo({userId:a,...b});await c.save();return c;}
```

### Comments

```javascript
// ✅ Good - Explains why, not what
// Filter out archived todos from active list
const activeTodos = todos.filter(t => !t.isArchived);

// ❌ Avoid - Obvious from code
// Filter todos
const activeTodos = todos.filter(t => !t.isArchived);
```

## 🏗️ Architecture Guidelines

### Follow the Layered Pattern

```
Request → Routes → Controllers → Services → Models → Database
```

**Routes** (src/routes/)
- Define endpoints
- Attach validators
- Attach authentication

**Controllers** (src/controllers/)
- Extract request data
- Call services
- Format responses
- Handle errors with try/catch

**Services** (src/services/)
- Implement business logic
- Database queries
- Data processing

**Models** (src/models/)
- Define schema
- Add indexes
- Add methods

### Never:
- ❌ Put business logic in controllers
- ❌ Make database queries in routes
- ❌ Skip error handling
- ❌ Return raw database errors
- ❌ Store secrets in code

## 🔐 Security Checklist

When adding new endpoints:

- [ ] Requires authentication (`authenticate` middleware)
- [ ] Filters by userId (ownership protection)
- [ ] Validates all inputs (Joi schema)
- [ ] Returns no sensitive data (except when needed)
- [ ] Has proper error handling
- [ ] Tested for injection attacks
- [ ] No hard-coded values
- [ ] Uses environment variables for config

### Example Secure Endpoint

```javascript
// Route
router.post(
  '/',
  authenticate,                    // ✅ Auth required
  validateBody(createTodoValidation), // ✅ Input validated
  TodoController.createTodo
);

// Controller
static async createTodo(req, res, next) {
  try {
    const todo = await TodoService.createTodo(req.userId, req.body);
    // ✅ userId from token
    // ✅ Validated body
    return res.status(201).json({...});
  } catch (error) {
    next(error); // ✅ Error handled
  }
}

// Service
static async createTodo(userId, todoData) {
  const todo = new Todo({
    userId,        // ✅ Set by service, not request
    ...todoData,
  });
  await todo.save();
  return todo;
}
```

## ✨ Adding a New Feature

### Step 1: Create the Model

**src/models/NewFeature.js:**
```javascript
const mongoose = require('mongoose');

const schema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    name: { type: String, required: true },
    // other fields...
  },
  { timestamps: true }
);

// Add indexes if needed
schema.index({ userId: 1, name: 1 });

module.exports = mongoose.model('NewFeature', schema);
```

### Step 2: Create the Service

**src/services/NewFeatureService.js:**
```javascript
const NewFeature = require('../models/NewFeature');

class NewFeatureService {
  static async create(userId, data) {
    const item = new NewFeature({
      userId,
      ...data,
    });
    await item.save();
    return item;
  }

  static async getAll(userId) {
    return await NewFeature.find({ userId });
  }

  static async getById(userId, id) {
    const item = await NewFeature.findOne({
      _id: id,
      userId, // Ownership check
    });
    if (!item) {
      const error = new Error('Not found');
      error.statusCode = 404;
      throw error;
    }
    return item;
  }

  static async update(userId, id, data) {
    const item = await NewFeature.findOne({ _id: id, userId });
    if (!item) {
      const error = new Error('Not found');
      error.statusCode = 404;
      throw error;
    }
    Object.assign(item, data);
    await item.save();
    return item;
  }

  static async delete(userId, id) {
    const result = await NewFeature.deleteOne({
      _id: id,
      userId,
    });
    if (result.deletedCount === 0) {
      const error = new Error('Not found');
      error.statusCode = 404;
      throw error;
    }
    return { message: 'Deleted' };
  }
}

module.exports = NewFeatureService;
```

### Step 3: Create the Controller

**src/controllers/NewFeatureController.js:**
```javascript
const NewFeatureService = require('../services/NewFeatureService');

class NewFeatureController {
  static async create(req, res, next) {
    try {
      const item = await NewFeatureService.create(req.userId, req.body);
      return res.status(201).json({
        success: true,
        message: 'Created successfully',
        data: { item },
      });
    } catch (error) {
      next(error);
    }
  }

  static async getAll(req, res, next) {
    try {
      const items = await NewFeatureService.getAll(req.userId);
      return res.status(200).json({
        success: true,
        data: { items },
      });
    } catch (error) {
      next(error);
    }
  }

  static async getById(req, res, next) {
    try {
      const item = await NewFeatureService.getById(req.userId, req.params.id);
      return res.status(200).json({
        success: true,
        data: { item },
      });
    } catch (error) {
      next(error);
    }
  }

  static async update(req, res, next) {
    try {
      const item = await NewFeatureService.update(
        req.userId,
        req.params.id,
        req.body
      );
      return res.status(200).json({
        success: true,
        message: 'Updated successfully',
        data: { item },
      });
    } catch (error) {
      next(error);
    }
  }

  static async delete(req, res, next) {
    try {
      const result = await NewFeatureService.delete(req.userId, req.params.id);
      return res.status(200).json({
        success: true,
        message: result.message,
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = NewFeatureController;
```

### Step 4: Create Validation Schemas

Add to **src/validators/index.js:**
```javascript
const createNewFeatureValidation = Joi.object({
  name: Joi.string().required().trim(),
  description: Joi.string().optional().trim(),
  // other fields...
});

const updateNewFeatureValidation = Joi.object({
  name: Joi.string().optional().trim(),
  description: Joi.string().optional().trim(),
}).min(1);
```

### Step 5: Create Routes

**src/routes/newFeatureRoutes.js:**
```javascript
const express = require('express');
const NewFeatureController = require('../controllers/NewFeatureController');
const { validateBody } = require('../middleware/validation');
const { authenticate } = require('../middleware/auth');
const {
  createNewFeatureValidation,
  updateNewFeatureValidation,
} = require('../validators');

const router = express.Router();

router.use(authenticate);

router.get('/', NewFeatureController.getAll);
router.post('/', validateBody(createNewFeatureValidation), NewFeatureController.create);
router.get('/:id', NewFeatureController.getById);
router.put('/:id', validateBody(updateNewFeatureValidation), NewFeatureController.update);
router.delete('/:id', NewFeatureController.delete);

module.exports = router;
```

### Step 6: Register Routes

In **src/index.js:**
```javascript
const newFeatureRoutes = require('./routes/newFeatureRoutes');

app.use('/api/new-features', newFeatureRoutes);
```

## 🧪 Testing Your Changes

### Unit Test Example

```javascript
describe('NewFeatureService.create', () => {
  it('should create a new item', async () => {
    const item = await NewFeatureService.create(userId, {
      name: 'Test Item',
    });

    expect(item).toBeDefined();
    expect(item.name).toBe('Test Item');
    expect(item.userId.toString()).toBe(userId.toString());
  });

  it('should fail without required fields', async () => {
    expect(async () => {
      await NewFeatureService.create(userId, {});
    }).rejects.toThrow();
  });
});
```

### Manual Testing

```bash
# Create
curl -X POST http://localhost:5000/api/new-features \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Test"}'

# Get all
curl http://localhost:5000/api/new-features \
  -H "Authorization: Bearer $TOKEN"

# Get one
curl http://localhost:5000/api/new-features/{id} \
  -H "Authorization: Bearer $TOKEN"

# Update
curl -X PUT http://localhost:5000/api/new-features/{id} \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Updated"}'

# Delete
curl -X DELETE http://localhost:5000/api/new-features/{id} \
  -H "Authorization: Bearer $TOKEN"
```

## 🐛 Bug Reporting

When reporting a bug:

1. **Description**: What's the issue?
2. **Steps to Reproduce**: How to trigger it?
3. **Expected Behavior**: What should happen?
4. **Actual Behavior**: What actually happens?
5. **Environment**: Node version, OS, etc.
6. **Error Messages**: Full error logs

## 📝 Pull Request Process

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feature/your-feature`
3. **Make** your changes
4. **Test** thoroughly
5. **Commit** with clear messages: `git commit -m "Add feature X"`
6. **Push** to your fork
7. **Create** a pull request with:
   - Clear title
   - Description of changes
   - Linked issues
   - Testing notes

## ✅ Pre-submission Checklist

Before submitting code:

- [ ] Code follows conventions above
- [ ] All inputs validated
- [ ] All database queries have userId filter
- [ ] Error handling implemented
- [ ] No console.log left in code
- [ ] No hard-coded secrets
- [ ] Tested manually
- [ ] No breaking changes
- [ ] Updated docs if needed
- [ ] No console errors

## 📚 Documentation Updates

When adding features:

1. Update **API_DOCUMENTATION.md** with new endpoints
2. Update **ARCHITECTURE.md** if changing patterns
3. Add **JSDoc comments** to functions
4. Update **README.md** if user-facing changes

### JSDoc Example

```javascript
/**
 * Create a new todo
 * @param {string} userId - User ID from token
 * @param {Object} todoData - Todo data
 * @param {string} todoData.title - Required title
 * @param {string} [todoData.description] - Optional description
 * @returns {Promise<Object>} Created todo document
 * @throws {Error} If validation fails
 */
static async createTodo(userId, todoData) {
  // implementation
}
```

## 🚀 Performance Guidelines

### Database Queries

✅ **Good:**
```javascript
// Use indexes
const todos = await Todo.find({ userId, isArchived: false })
  .sort({ dueDate: 1 })
  .limit(10);

// Parallel queries
const [todos, count] = await Promise.all([
  Todo.find(...),
  Todo.countDocuments(...)
]);
```

❌ **Avoid:**
```javascript
// Fetch all then filter
const allTodos = await Todo.find({ userId });
const filtered = allTodos.filter(t => t.priority === 'high');

// Sequential queries
const todos = await Todo.find(...);
const count = await Todo.countDocuments(...);
```

### Memory Usage

```javascript
// ✅ Stream large datasets
const stream = Todo.find().stream();
stream.on('data', (doc) => { /* process */ });

// ❌ Load everything into memory
const allTodos = await Todo.find(); // Bad for millions of records
```

## 📊 Code Review Checklist

Reviewers should verify:

- [ ] Follows established patterns
- [ ] All inputs validated
- [ ] Ownership protection implemented
- [ ] Error handling complete
- [ ] No breaking changes
- [ ] Performance acceptable
- [ ] Security considerations met
- [ ] Code is readable
- [ ] Tests included
- [ ] Documentation updated

## 🔗 Useful Links

- [JavaScript Style Guide](https://airbnb.io/javascript/)
- [MongoDB Docs](https://docs.mongodb.com/)
- [Express Best Practices](https://expressjs.com/en/advanced/best-practice-security.html)
- [Joi Documentation](https://joi.dev/)

## 📞 Getting Help

- Review existing code as examples
- Check `ARCHITECTURE.md` for patterns
- Read `API_DOCUMENTATION.md` for standards
- Ask questions in pull requests
- Check closed issues for solutions

---

**Thank you for contributing!** 🙏
