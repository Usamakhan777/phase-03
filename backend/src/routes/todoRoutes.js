const express = require('express');
const TodoController = require('../controllers/TodoController');
const { validateBody, validateQuery } = require('../middleware/validation');
const { authenticate } = require('../middleware/auth');
const {
  createTodoValidation,
  updateTodoValidation,
  getTodoQueryValidation,
} = require('../validators');

const router = express.Router();

// All routes require authentication
router.use(authenticate);

// Get all todos with filtering, sorting, pagination
router.get('/', validateQuery(getTodoQueryValidation), TodoController.getTodos);

// Get archived todos
router.get('/archived', TodoController.getArchivedTodos);

// Create a new todo
router.post('/', validateBody(createTodoValidation), TodoController.createTodo);

// Get a single todo
router.get('/:id', TodoController.getTodoById);

// Update a todo
router.put('/:id', validateBody(updateTodoValidation), TodoController.updateTodo);

// Archive a todo (soft delete)
router.patch('/:id/archive', TodoController.archiveTodo);

// Restore an archived todo
router.patch('/:id/restore', TodoController.restoreTodo);

// Delete a todo permanently
router.delete('/:id', TodoController.deleteTodo);

// Delete all archived todos permanently
router.delete('/archived/all', TodoController.deleteAllArchivedTodos);

module.exports = router;
